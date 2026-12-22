import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { ColumnFiltersState, SortingState, VisibilityState } from "@tanstack/react-table"

export interface CsvViewerState {
    rawText: string
    fileName: string | null
    separator: string
    customSep: string
    globalFilter: string
    columnFilters: ColumnFiltersState
    columnVisibility: VisibilityState
    sorting: SortingState
    advancedFilters: boolean
    pageSize: number
    dropdownLabelsActive: boolean
    maxUniqueValues: number
    dropdownFilters: Record<string, string[]>
    // actions
    setRawText: (text: string) => void
    setFileName: (name: string | null) => void
    setSeparator: (sep: string) => void
    setCustomSep: (sep: string) => void
    setGlobalFilter: (filter: string) => void
    setColumnFilters: (filters: ColumnFiltersState) => void
    setColumnVisibility: (visibility: VisibilityState) => void
    setSorting: (sorting: SortingState) => void
    setAdvancedFilters: (v: boolean) => void
    setPageSize: (size: number) => void
    setDropdownLabelsActive: (v: boolean) => void
    setMaxUniqueValues: (n: number) => void
    setDropdownFilters: (filters: Record<string, string[]>) => void
    toggleDropdownFilter: (column: string, value: string) => void
    loadText: (text: string, name?: string) => void
    clearData: () => void
}

export const useCsvViewerStore = create<CsvViewerState>()(
    persist(
        (set) => ({
            // ── State ───────────────────────────────────────
            rawText: "",
            fileName: null,
            separator: ",",
            customSep: "",
            globalFilter: "",
            columnFilters: [],
            columnVisibility: {},
            sorting: [],
            advancedFilters: false,
            pageSize: 25,
            dropdownLabelsActive: false,
            maxUniqueValues: 10,
            dropdownFilters: {},

            // ── Actions ─────────────────────────────────────
            setRawText: (rawText) => set({ rawText }),
            setFileName: (fileName) => set({ fileName }),
            setSeparator: (separator) => set({ separator }),
            setCustomSep: (customSep) => set({ customSep }),
            setGlobalFilter: (globalFilter) => set({ globalFilter }),
            setColumnFilters: (columnFilters) => set({ columnFilters }),
            setColumnVisibility: (columnVisibility) => set({ columnVisibility }),
            setSorting: (sorting) => set({ sorting }),
            setAdvancedFilters: (advancedFilters) => set({ advancedFilters }),
            setPageSize: (pageSize) => set({ pageSize }),
            setDropdownLabelsActive: (dropdownLabelsActive) => set({ dropdownLabelsActive }),
            setMaxUniqueValues: (maxUniqueValues) => set({ maxUniqueValues }),
            setDropdownFilters: (dropdownFilters) => set({ dropdownFilters }),
            toggleDropdownFilter: (column, value) =>
                set((state) => {
                    const current = state.dropdownFilters[column] ?? []
                    const next = current.includes(value)
                        ? current.filter((v) => v !== value)
                        : [...current, value]
                    return { dropdownFilters: { ...state.dropdownFilters, [column]: next } }
                }),

            loadText: (rawText, fileName) =>
                set({
                    rawText,
                    fileName: fileName ?? null,
                    columnVisibility: {},
                    columnFilters: [],
                    sorting: [],
                    globalFilter: "",
                    dropdownFilters: {},
                }),

            clearData: () =>
                set({
                    rawText: "",
                    fileName: null,
                    globalFilter: "",
                    columnFilters: [],
                    columnVisibility: {},
                    sorting: [],
                    dropdownFilters: {},
                }),
        }),
        {
            name: "csv-viewer-store", // localStorage key
            // Skip persisting ephemeral table state if rawText is empty
            partialize: (state) => ({
                rawText: state.rawText,
                fileName: state.fileName,
                separator: state.separator,
                customSep: state.customSep,
                globalFilter: state.globalFilter,
                columnFilters: state.columnFilters,
                columnVisibility: state.columnVisibility,
                sorting: state.sorting,
                advancedFilters: state.advancedFilters,
                pageSize: state.pageSize,
                dropdownLabelsActive: state.dropdownLabelsActive,
                maxUniqueValues: state.maxUniqueValues,
                dropdownFilters: state.dropdownFilters,
            }),
        }
    )
)
