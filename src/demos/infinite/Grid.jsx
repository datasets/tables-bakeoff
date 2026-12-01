/* A DataSource holds the rows and does the sorting; the InfiniteTable inside
 * it draws them with row and column virtualization. Columns are a map keyed
 * by id, not an array, and theming is CSS variables, so dark mode is a class
 * plus the site's colours as --infinite-* tokens. */

import { useMemo, useState } from "react";
import { DataSource, InfiniteTable } from "@infinite-table/infinite-react";

const WIDTH_FOR = { number: 112, date: 118, string: 152 };

export function InfiniteGrid({ data, formatCell, theme, api, editable = false }) {
  const [sortInfo, setSortInfo] = useState(null);
  // #region sort hook for the harness (not counted in lines written)
  // The harness's sort action drives the same state a header click does.
  if (api) api.setSortInfo = setSortInfo;
  // #endregion

  const columns = useMemo(
    () =>
      Object.fromEntries(
        data.columns.map((c) => [
          c.name,
          {
            field: c.name,
            header: c.label,
            // start / end, not left / right.
            align: c.align === "right" ? "end" : "start",
            // dataType picks the sort: numeric for prices, string otherwise.
            dataType: c.type === "number" ? "number" : "string",
            defaultWidth: WIDTH_FOR[c.type] ?? WIDTH_FOR.string,
            valueFormatter: ({ value }) => formatCell(value, c),
            // #region edit test (not counted in lines written)
            ...(editable && c.name === "price"
              ? { defaultEditable: true, getValueToPersist: ({ value }) => Number(value) }
              : {}),
            // #endregion
          },
        ])
      ),
    [data, formatCell, editable]
  );

  // #region edit test (not counted in lines written)
  /* The DataSource keeps its own copy of an edited row rather than mutating
   * ours, so the edit test copies the saved value back into data.rows, which
   * is what the harness's readout reads. */
  const onEditPersistSuccess = ({ value, column, data: row }) => {
    const source = data.rows.find((r) => r.id === row.id);
    if (source) source[column.field] = value;
  };
  // #endregion

  return (
    <DataSource primaryKey="id" data={data.rows} sortInfo={sortInfo} onSortInfoChange={setSortInfo}>
      <InfiniteTable
        columns={columns}
        rowHeight={32}
        columnDefaultEditable={false}
        // Size, class and style go to the grid's root element through
        // domProps; a top-level style prop is not applied there.
        domProps={{
          className: theme.dark ? "infinite-theme-mode--dark" : "infinite-theme-mode--light",
          style: { height: "100%", ...themeVars(theme) },
        }}
        {...(editable ? { onEditPersistSuccess } : {})}
      />
    </DataSource>
  );
}

/** The site's font in both modes, so this grid matches the other demos; in
 *  dark mode the site's surfaces too, over Infinite's own dark palette. */
function themeVars(t) {
  const base = {
    "--infinite-font-family": t.fontSans,
    "--infinite-font-size": "13px",
    "--infinite-accent-color": t.palette[0],
  };
  if (!t.dark) return base;
  return {
    ...base,
    "--infinite-background": t.surface,
    "--infinite-row-background": t.surface,
    "--infinite-row-odd-background": t.page,
    "--infinite-header-cell-background": t.page,
    "--infinite-cell-color": t.text,
    "--infinite-header-color": t.textSecondary,
    "--infinite-cell-border": `1px solid ${t.grid}`,
  };
}
