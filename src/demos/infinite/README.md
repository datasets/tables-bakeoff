---
name: Infinite Table
version: 11.1.0
license: Commercial, free to use with a footer link
docs: https://infinite-table.com/docs
homepage: https://infinite-table.com
github: https://github.com/infinite-table/infinite-react
npm: "@infinite-table/infinite-react"
tagline: React grid with sort, filters, grouping and pivot in one package.
---

- Two components: a `DataSource` that holds the rows and sorts, filters and groups them, and an `InfiniteTable` inside it that draws them. Columns are an object keyed by column id, not an array.
- Every feature is in the free package. Without a license key it shows a "Powered by Infinite Table" footer, a white bar in dark mode too, and logs one `console.info` note saying so.
- Size and class go through `domProps`. A top-level `style={{ height: "100%" }}` is not applied to the grid's root, and the grid collapses to about one row. Column `align` takes `start` and `end`, not `left` and `right`.
- It draws grid markup (`div`s), not a `<table>`, with rows and columns virtualized. Cells have `user-select: none`, so browser text selection and copy find nothing. Arrow keys move between cells. Tab reaches the column headers, where Enter sorts and the arrow keys move between headers and down into the body.
- Editing is a column flag. The `DataSource` keeps its own copy of an edited row rather than writing into yours; read it back in `onEditPersistSuccess` or from the data source. There is no clipboard paste.
