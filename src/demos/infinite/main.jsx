import "@infinite-table/infinite-react/index.css";
import { flushSync } from "react-dom";
import { mountDemo } from "../../harness/mount.js";
import { mountReact } from "../../harness/react-host.js";
import { InfiniteGrid } from "./Grid.jsx";
import { parseFrontmatter } from "../../harness/frontmatter.js";
import readme from "./README.md?raw";

const { meta: frontmatter, body: notes } = parseFrontmatter(readme);
export const meta = { ...frontmatter, notes };

/** One implementation for all four datasets. The grid measures its viewport
 *  before it draws any rows, so the clock stays open until a data cell is in
 *  the DOM. */
function mount(host, data, ctx) {
  // #region sort hook for the harness (not counted in lines written)
  // Sort through the same state a header click sets. The DataSource sorts
  // after that commit, not inside it, so the clock stays open until the
  // rows on screen are in order.
  const api = {};
  ctx.provideSort((field) => {
    flushSync(() => api.setSortInfo(field ? [{ field, dir: 1 }] : null));
    if (field) return untilFrame(() => sortedOnScreen(host, field));
  });
  // #endregion
  return mountReact(
    host,
    <InfiniteGrid data={data} formatCell={ctx.formatCell} theme={ctx.theme} api={api} />,
    (el) => {
      if (!el.querySelector(".InfiniteColumnCell[data-row-index]")) return false;
      // The grid scrolls its own virtual scroll container; the harness host
      // never moves, so without this the FPS button would scroll a
      // motionless box and report a fabricated 60fps.
      el.querySelector(".InfiniteVirtualScrollContainer")?.setAttribute("data-scroller", "");
      return true;
    }
  );
}

// #region sort hook for the harness (not counted in lines written)
/** True when the cells of numeric column `field` on screen read ascending. */
function sortedOnScreen(host, field) {
  const values = [...host.querySelectorAll(`.InfiniteColumnCell[data-column-id="${field}"]`)]
    .sort((a, b) => a.dataset.rowIndex - b.dataset.rowIndex)
    .map((c) => Number(c.textContent.replace(/,/g, "")));
  return values.length > 1 && values.every((v, i) => i === 0 || values[i - 1] <= v);
}

/** Resolve on the first animation frame where `check()` is true. */
function untilFrame(check) {
  return new Promise((resolve, reject) => {
    let frames = 0;
    const tick = () => {
      if (check()) return resolve();
      if (++frames > 600) return reject(new Error("rows not sorted within 600 frames"));
      requestAnimationFrame(tick);
    };
    tick();
  });
}
// #endregion

// #region edit test (not counted in lines written)
/** The edit test: the same grid with Price editable. */
function edit(host, data, ctx) {
  return mountReact(
    host,
    <InfiniteGrid data={data} editable formatCell={ctx.formatCell} theme={ctx.theme} />
  );
}
// #endregion

export const tables = { small: mount, wide: mount, medium: mount, large: mount };

export const source = mount;

mountDemo({ meta, tables, source, edit });
