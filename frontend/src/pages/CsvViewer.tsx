import { useCallback, useRef, useMemo, useEffect } from "react"
import {
    useReactTable,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    flexRender,
    type ColumnDef,
    type ColumnFiltersState,
    type VisibilityState,
    type SortingState,
} from "@tanstack/react-table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Upload,
    Clipboard,
    FileSpreadsheet,
    SlidersHorizontal,
    Search,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    ChevronDown,
    X,
    Filter,
    ArrowUpDown,
    ArrowUp,
    ArrowDown,
    Tag,
    Info,
    AlertCircle,
    Plus,
    Minus,
} from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useCsvViewerStore } from "@/store/csvViewerStore"
import { useState } from "react"

// ─── Types ────────────────────────────────────────────────────────────────────
type CsvRow = Record<string, string>

const SEPARATOR_OPTIONS = [
    { label: "Comma (,)", value: "," },
    { label: "Semicolon (;)", value: ";" },
    { label: "Tab (\\t)", value: "\t" },
    { label: "Pipe (|)", value: "|" },
    { label: "Custom…", value: "custom" },
]

// ─── CSV Parser ────────────────────────────────────────────────────────────────
function parseCsv(text: string, sep: string): { headers: string[]; rows: CsvRow[] } {
    const lines = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n")
    const nonEmpty = lines.filter((l) => l.trim() !== "")
    if (nonEmpty.length === 0) return { headers: [], rows: [] }

    const parseLine = (line: string): string[] => {
        const result: string[] = []
        let current = ""
        let inQuotes = false
        for (let i = 0; i < line.length; i++) {
            const ch = line[i]
            if (ch === '"') {
                if (inQuotes && line[i + 1] === '"') { current += '"'; i++ }
                else inQuotes = !inQuotes
            } else if (line.slice(i, i + sep.length) === sep && !inQuotes) {
                result.push(current); current = ""; i += sep.length - 1
            } else {
                current += ch
            }
        }
        result.push(current)
        return result.map((c) => c.trim())
    }

    const headers = parseLine(nonEmpty[0])
    const rows: CsvRow[] = nonEmpty.slice(1).map((line) => {
        const values = parseLine(line)
        const row: CsvRow = {}
        headers.forEach((h, i) => { row[h] = values[i] ?? "" })
        return row
    })
    return { headers, rows }
}

// ─── Dropdown Label Filter ─────────────────────────────────────────────────────
type LabelOption = { raw: string; label: string; count: number }

function DropdownLabelFilter({
    column,
    options,
    selected,
    onToggle,
    onClear,
}: {
    column: string
    options: LabelOption[]
    selected: string[]
    onToggle: (value: string) => void
    onClear: () => void
}) {
    const isActive = selected.length > 0
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant={isActive ? "default" : "outline"}
                    size="sm"
                    className="h-7 text-xs gap-1 px-2.5 max-w-[180px]"
                >
                    <span className="truncate font-medium">{column}</span>
                    {isActive ? (
                        <Badge className="ml-0.5 h-4 min-w-4 px-1 text-[10px] rounded-full">{selected.length}</Badge>
                    ) : (
                        <ChevronDown className="h-3 w-3 opacity-50 shrink-0" />
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56 max-h-72 overflow-y-auto">
                <DropdownMenuLabel className="text-xs font-semibold">{column}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {isActive && (
                    <>
                        <button
                            onClick={onClear}
                            className="w-full text-left px-2 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-accent rounded-sm"
                        >
                            Clear selection
                        </button>
                        <DropdownMenuSeparator />
                    </>
                )}
                {options.map((opt) => (
                    <DropdownMenuCheckboxItem
                        key={opt.raw}
                        checked={selected.includes(opt.raw)}
                        onCheckedChange={() => onToggle(opt.raw)}
                        className="text-xs"
                    >
                        <span className={`flex-1 truncate ${opt.raw === "" ? "italic text-muted-foreground" : ""}`}>
                            {opt.label}
                        </span>
                        <Badge variant="secondary" className="ml-2 h-4 px-1.5 text-[10px] font-normal shrink-0">
                            {opt.count}
                        </Badge>
                    </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

// ─── Column Filter Input ───────────────────────────────────────────────────────
function ColumnFilter({ columnId, table }: { columnId: string; table: ReturnType<typeof useReactTable<CsvRow>> }) {
    const column = table.getColumn(columnId)
    const value = (column?.getFilterValue() as string) ?? ""
    return (
        <Input
            placeholder={`Filter ${columnId}…`}
            value={value}
            onChange={(e) => column?.setFilterValue(e.target.value)}
            className="h-7 text-xs mt-1 w-full"
        />
    )
}

// ─── Field Sidebar Row ────────────────────────────────────────────────────────
function FieldRow({
    colId, isNumber, visible, onToggle, getTopValues, totalRows, sampled, activeValues, onFilterValue,
}: {
    colId: string; isNumber: boolean; visible: boolean; onToggle: () => void
    getTopValues: (colId: string) => { val: string; count: number; pct: number }[]
    totalRows: number; sampled: boolean
    activeValues: string[]
    onFilterValue: (val: string) => void
}) {
    const [open, setOpen] = useState(false)
    const [topValues, setTopValues] = useState<{ val: string; count: number; pct: number }[]>([])

    useEffect(() => { if (open) setTopValues(getTopValues(colId)) }, [open, colId, getTopValues])

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <div className="flex items-center gap-1 px-1 py-0.5 rounded hover:bg-accent group text-xs">
                <PopoverTrigger asChild>
                    <button className="flex items-center gap-1.5 flex-1 min-w-0 text-left">
                        <span className={`w-3 text-[10px] font-bold shrink-0 ${isNumber ? "text-amber-500" : "text-blue-400"}`}>
                            {isNumber ? "#" : "t"}
                        </span>
                        <span className="truncate flex-1">{colId}</span>
                        {activeValues.length > 0 && (
                            <span className="shrink-0 h-3.5 min-w-3.5 px-1 rounded-full bg-primary text-primary-foreground text-[9px] font-medium flex items-center justify-center tabular-nums">
                                {activeValues.length}
                            </span>
                        )}
                    </button>
                </PopoverTrigger>
                <button
                    className="opacity-0 group-hover:opacity-100 shrink-0 text-muted-foreground hover:text-foreground"
                    onClick={onToggle}
                    title={visible ? "Remove field" : "Add field"}
                >
                    {visible ? <Minus className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                </button>
            </div>
            <PopoverContent side="right" align="start" className="w-64 p-3 space-y-2">
                <p className="text-xs font-semibold truncate">{colId}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Top values</p>
                <div className="space-y-1.5">
                    {topValues.length === 0
                        ? <p className="text-xs text-muted-foreground">No values</p>
                        : topValues.map(({ val, pct }) => {
                            const isActive = activeValues.includes(val)
                            return (
                                <div key={val} className="space-y-0.5">
                                    <div className="flex items-center gap-1.5 text-xs">
                                        <span className={`truncate font-mono flex-1 ${isActive ? "text-primary font-medium" : ""}`}>
                                            {val === "" ? <em className="not-italic text-muted-foreground">(empty)</em> : val}
                                        </span>
                                        <span className="text-muted-foreground shrink-0 tabular-nums">{pct}%</span>
                                        <button
                                            className={`shrink-0 rounded p-0.5 transition-colors ${isActive ? "text-primary hover:text-destructive" : "text-muted-foreground hover:text-foreground"}`}
                                            onClick={() => onFilterValue(val)}
                                            title={isActive ? "Remove filter" : "Filter for value"}
                                        >
                                            {isActive ? <X className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                                        </button>
                                    </div>
                                    <div className="h-1 rounded-full bg-muted overflow-hidden">
                                        <div className={`h-full rounded-full ${isActive ? "bg-primary" : "bg-primary/40"}`} style={{ width: `${pct}%` }} />
                                    </div>
                                </div>
                            )
                        })}
                </div>
                <p className="text-[10px] text-muted-foreground">
                    {sampled ? `Sampled from first 1,000 of ${totalRows.toLocaleString()} rows` : `${totalRows.toLocaleString()} rows`}
                </p>
            </PopoverContent>
        </Popover>
    )
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function CsvViewer() {
    // ── Persisted state from Zustand store ────────────────────────────────────
    const {
        rawText,
        fileName,
        separator,
        customSep,
        globalFilter,
        columnFilters,
        columnVisibility,
        sorting,
        advancedFilters,
        pageSize,
        dropdownLabelsActive,
        maxUniqueValues,
        dropdownFilters,
        setSeparator,
        setCustomSep,
        setGlobalFilter,
        setColumnFilters,
        setColumnVisibility,
        setSorting,
        setAdvancedFilters,
        setPageSize,
        setDropdownLabelsActive,
        setMaxUniqueValues,
        setDropdownFilters,
        toggleDropdownFilter,
        loadText,
        clearData,
    } = useCsvViewerStore()

    // ── Ephemeral (not persisted) ────────────────────────────────────────────
    const [inputTab, setInputTab] = useState("drop")
    const [pasteText, setPasteText] = useState("")
    const [isDragging, setIsDragging] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)
    const [labelsOpen, setLabelsOpen] = useState(false)
    const [fieldSearch, setFieldSearch] = useState("")

    const effectiveSep = separator === "custom" ? (customSep || ",") : separator

    const { headers, rows } = useMemo(() => parseCsv(rawText, effectiveSep), [rawText, effectiveSep])

    // Pre-filter rows by dropdown label selections (before TanStack)
    const filteredRows = useMemo(() => {
        const active = Object.entries(dropdownFilters).filter(
            ([col, vals]) => vals.length > 0 && headers.includes(col)
        )
        if (!active.length) return rows
        return rows.filter((row) =>
            active.every(([col, selected]) => selected.includes(row[col] ?? ""))
        )
    }, [rows, headers, dropdownFilters])

    // Columns eligible for dropdown label filters (low cardinality)
    const groupableColumns = useMemo(() => {
        if (!dropdownLabelsActive || rows.length === 0) return []
        return headers
            .filter((h) => {
                const unique = new Set(rows.map((r) => r[h] ?? ""))
                return unique.size >= 2 && unique.size <= maxUniqueValues
            })
            .map((h) => {
                const counts = new Map<string, number>()
                rows.forEach((r) => {
                    const v = r[h] ?? ""
                    counts.set(v, (counts.get(v) ?? 0) + 1)
                })
                return {
                    id: h,
                    options: Array.from(counts.entries())
                        .sort((a, b) => b[1] - a[1])
                        .map(([raw, count]) => ({
                            raw,
                            label: raw === "" ? "EMPTY FIELD" : raw,
                            count,
                        })) as LabelOption[],
                }
            })
    }, [headers, rows, maxUniqueValues, dropdownLabelsActive])

    const hasActiveDropdownFilters = Object.values(dropdownFilters).some((v) => v.length > 0)

    // ── Sidebar computed values ──────────────────────────────────────────────
    const colTypes = useMemo(() => {
        const types: Record<string, "number" | "text"> = {}
        headers.forEach(h => {
            const sample = rows.slice(0, 100).map(r => r[h]).filter(v => v !== "" && v != null)
            types[h] = sample.length > 0 && sample.every(v => !isNaN(Number(String(v)))) ? "number" : "text"
        })
        return types
    }, [headers, rows])

    const getTopValues = useCallback((colId: string) => {
        const sample = rows.slice(0, 1000)
        const counts: Record<string, number> = {}
        sample.forEach(r => {
            const v = String(r[colId] ?? "")
            counts[v] = (counts[v] || 0) + 1
        })
        const total = sample.length || 1
        return Object.entries(counts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([val, count]) => ({ val, count, pct: Math.round(count / total * 1000) / 10 }))
    }, [rows])

    const visibleHeaders = useMemo(() => headers.filter(h => (columnVisibility as VisibilityState)[h] !== false), [headers, columnVisibility])
    const hiddenHeaders = useMemo(() => headers.filter(h => (columnVisibility as VisibilityState)[h] === false), [headers, columnVisibility])
    const filteredVisible = useMemo(() => visibleHeaders.filter(h => !fieldSearch || h.toLowerCase().includes(fieldSearch.toLowerCase())), [visibleHeaders, fieldSearch])
    const filteredHidden = useMemo(() => hiddenHeaders.filter(h => !fieldSearch || h.toLowerCase().includes(fieldSearch.toLowerCase())), [hiddenHeaders, fieldSearch])

    // ── Build columns ────────────────────────────────────────────────────────
    const columns = useMemo<ColumnDef<CsvRow>[]>(
        () =>
            headers.map((h) => ({
                id: h,
                accessorKey: h,
                header: h,
                filterFn: "includesString" as const,
                size: 160,
                minSize: 120,
            })),
        [headers]
    )

    // ── Tanstack table ───────────────────────────────────────────────────────
    const table = useReactTable({
        data: filteredRows,
        columns,
        state: {
            globalFilter,
            columnFilters: columnFilters as ColumnFiltersState,
            columnVisibility: columnVisibility as VisibilityState,
            sorting: sorting as SortingState,
        },
        onGlobalFilterChange: setGlobalFilter,
        onColumnFiltersChange: (updater) => {
            const next = typeof updater === "function" ? updater(columnFilters as ColumnFiltersState) : updater
            setColumnFilters(next)
        },
        onColumnVisibilityChange: (updater) => {
            const next = typeof updater === "function" ? updater(columnVisibility as VisibilityState) : updater
            setColumnVisibility(next)
        },
        onSortingChange: (updater) => {
            const next = typeof updater === "function" ? updater(sorting as SortingState) : updater
            setSorting(next)
        },
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        initialState: { pagination: { pageSize } },
        globalFilterFn: "includesString",
    })

    // Sync pageSize into table when it changes
    useEffect(() => { table.setPageSize(pageSize) }, [pageSize])

    // ── Handlers ──────────────────────────────────────────────────────────────
    const handleFile = useCallback((file: File) => {
        const reader = new FileReader()
        reader.onload = (e) => loadText(e.target?.result as string, file.name)
        reader.readAsText(file)
    }, [loadText])

    const onDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
        const file = e.dataTransfer.files[0]
        if (file) handleFile(file)
    }, [handleFile])

    const onDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(true) }
    const onDragLeave = () => setIsDragging(false)

    const hasData = rows.length > 0
    const filteredCount = table.getFilteredRowModel().rows.length
    const parseWarning = rawText.trim().length > 0 && headers.length === 0

    return (
        <div className="space-y-3">
            {parseWarning && (
                <Alert className="border-amber-500/40 bg-amber-500/5">
                    <AlertCircle className="h-4 w-4 text-amber-500" />
                    <AlertDescription>Could not parse file. Try a different separator or check the file format.</AlertDescription>
                </Alert>
            )}

            {/* Header */}
            {hasData && (
                <div className="flex justify-end">
                    <Button variant="outline" size="sm" onClick={clearData} className="gap-1.5">
                        <X className="h-3.5 w-3.5" /> Clear
                    </Button>
                </div>
            )}

            {/* Input Section */}
            {!hasData && (
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileSpreadsheet className="h-5 w-5" />
                            Load Data
                        </CardTitle>
                        <CardDescription>Drag &amp; drop a file, pick one from disk, or paste CSV content</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* Separator selector */}
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-medium text-muted-foreground shrink-0">Separator:</span>
                            <Select value={separator} onValueChange={setSeparator}>
                                <SelectTrigger className="w-48">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {SEPARATOR_OPTIONS.map((o) => (
                                        <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {separator === "custom" && (
                                <Input
                                    value={customSep}
                                    onChange={(e) => setCustomSep(e.target.value)}
                                    placeholder="Enter separator"
                                    className="w-32"
                                    maxLength={5}
                                />
                            )}
                        </div>

                        <Tabs value={inputTab} onValueChange={setInputTab}>
                            <TabsList>
                                <TabsTrigger value="drop" className="gap-2">
                                    <Upload className="h-4 w-4" /> File
                                </TabsTrigger>
                                <TabsTrigger value="paste" className="gap-2">
                                    <Clipboard className="h-4 w-4" /> Paste
                                </TabsTrigger>
                            </TabsList>

                            {/* Drag & drop / file picker tab */}
                            <TabsContent value="drop" className="mt-4">
                                <div
                                    onDrop={onDrop}
                                    onDragOver={onDragOver}
                                    onDragLeave={onDragLeave}
                                    className={`
                    relative flex flex-col items-center justify-center gap-4
                    border-2 border-dashed rounded-xl p-16 transition-all cursor-pointer
                    ${isDragging
                                            ? "border-primary bg-primary/5 scale-[1.01]"
                                            : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/30"
                                        }
                  `}
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <div className={`rounded-full p-4 ${isDragging ? "bg-primary/10" : "bg-muted"}`}>
                                        <Upload className={`h-8 w-8 ${isDragging ? "text-primary" : "text-muted-foreground"}`} />
                                    </div>
                                    <div className="text-center">
                                        <p className="font-semibold text-lg">
                                            {isDragging ? "Release to load file" : "Drop your file here"}
                                        </p>
                                        <p className="text-muted-foreground text-sm mt-1">
                                            or click to browse — supports .csv, .tsv, .txt and any delimited format
                                        </p>
                                    </div>
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept=".csv,.tsv,.txt"
                                        className="sr-only"
                                        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f) }}
                                    />
                                </div>
                            </TabsContent>

                            {/* Paste tab */}
                            <TabsContent value="paste" className="mt-4 space-y-3">
                                <textarea
                                    className="w-full h-48 rounded-md border bg-background px-3 py-2 text-sm font-mono resize-y focus:outline-none focus:ring-2 focus:ring-ring"
                                    placeholder={`Paste CSV content here…\ne.g. name,age,city\nAlice,30,NYC`}
                                    value={pasteText}
                                    onChange={(e) => setPasteText(e.target.value)}
                                />
                                <div className="flex gap-2">
                                    <Button
                                        onClick={() => loadText(pasteText)}
                                        disabled={!pasteText.trim()}
                                        className="gap-2"
                                    >
                                        <FileSpreadsheet className="h-4 w-4" /> Load CSV
                                    </Button>
                                    <Button
                                        variant="outline"
                                        onClick={async () => {
                                            const text = await navigator.clipboard.readText()
                                            setPasteText(text)
                                        }}
                                        className="gap-2"
                                    >
                                        <Clipboard className="h-4 w-4" /> Paste from clipboard
                                    </Button>
                                </div>
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>
            )}

            {/* Data section */}
            {hasData && (
                <div className="flex gap-3 items-start">
                    {/* Field Sidebar */}
                    <aside className="w-52 shrink-0 border rounded-lg p-2 space-y-3 max-h-[calc(100vh-12rem)] overflow-y-auto sticky top-0">
                        <Input
                            placeholder="Search fields…"
                            value={fieldSearch}
                            onChange={(e) => setFieldSearch(e.target.value)}
                            className="h-7 text-xs"
                        />
                        {filteredVisible.length > 0 && (
                            <div>
                                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide px-1 pb-1">
                                    Selected fields
                                </p>
                                <div className="space-y-0.5">
                                    {filteredVisible.map(h => (
                                        <FieldRow
                                            key={h}
                                            colId={h}
                                            isNumber={colTypes[h] === "number"}
                                            visible={true}
                                            onToggle={() => setColumnVisibility({ ...(columnVisibility as VisibilityState), [h]: false })}
                                            getTopValues={getTopValues}
                                            totalRows={rows.length}
                                            sampled={rows.length > 1000}
                                            activeValues={dropdownFilters[h] ?? []}
                                            onFilterValue={(val) => toggleDropdownFilter(h, val)}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                        {filteredHidden.length > 0 && (
                            <div>
                                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide px-1 pb-1">
                                    Available fields
                                </p>
                                <div className="space-y-0.5">
                                    {filteredHidden.map(h => (
                                        <FieldRow
                                            key={h}
                                            colId={h}
                                            isNumber={colTypes[h] === "number"}
                                            visible={false}
                                            onToggle={() => setColumnVisibility({ ...(columnVisibility as VisibilityState), [h]: true })}
                                            getTopValues={getTopValues}
                                            totalRows={rows.length}
                                            sampled={rows.length > 1000}
                                            activeValues={dropdownFilters[h] ?? []}
                                            onFilterValue={(val) => toggleDropdownFilter(h, val)}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                    </aside>

                    {/* Main area */}
                    <div className="flex-1 min-w-0 space-y-2">
                    {/* Toolbar — single compact row */}
                    <div className="flex items-center gap-1.5">
                        {/* Info badges */}
                        <div className="flex items-center gap-1 shrink-0">
                            {fileName && (
                                <Badge variant="secondary" className="gap-1 text-xs h-6 px-2">
                                    <FileSpreadsheet className="h-3 w-3" />
                                    <span className="max-w-[120px] truncate">{fileName}</span>
                                </Badge>
                            )}
                            <Badge variant="outline" className="text-xs h-6 px-2 font-normal">
                                {rows.length}r · {headers.length}c
                            </Badge>
                            {filteredCount < rows.length && (
                                <Badge variant="default" className="text-xs h-6 px-2 font-normal">
                                    {filteredCount} shown
                                </Badge>
                            )}
                        </div>

                        {/* Spacer */}
                        <div className="flex-1" />

                        {/* Separator */}
                        <div className="flex items-center gap-1 shrink-0">
                            <span className="text-xs text-muted-foreground">Sep:</span>
                            <Select value={separator} onValueChange={setSeparator}>
                                <SelectTrigger className="h-7 w-32 text-xs">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {SEPARATOR_OPTIONS.map((o) => (
                                        <SelectItem key={o.value} value={o.value} className="text-xs">{o.label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {separator === "custom" && (
                                <Input
                                    value={customSep}
                                    onChange={(e) => setCustomSep(e.target.value)}
                                    placeholder="sep"
                                    className="h-7 w-14 text-xs"
                                    maxLength={5}
                                />
                            )}
                        </div>

                        {/* Global search */}
                        <div className="relative shrink-0">
                            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground pointer-events-none" />
                            <Input
                                placeholder="Search all columns…"
                                value={globalFilter}
                                onChange={(e) => setGlobalFilter(e.target.value)}
                                className="pl-7 h-7 w-44 text-xs"
                            />
                            {globalFilter && (
                                <button
                                    className="absolute right-1.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                    onClick={() => setGlobalFilter("")}
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            )}
                        </div>

                        {/* Dropdown labels popover */}
                        <Popover open={labelsOpen} onOpenChange={(open) => {
                            setLabelsOpen(open)
                            if (open) setDropdownLabelsActive(true)
                        }}>
                            <PopoverTrigger asChild>
                                <Button
                                    variant={hasActiveDropdownFilters ? "default" : "outline"}
                                    size="sm"
                                    className="gap-1 h-7 text-xs px-2 shrink-0"
                                >
                                    <Tag className="h-3 w-3" />
                                    Labels
                                    {hasActiveDropdownFilters && (
                                        <Badge className="ml-0.5 h-4 min-w-4 px-1 text-[10px] rounded-full">
                                            {Object.values(dropdownFilters).filter((v) => v.length > 0).length}
                                        </Badge>
                                    )}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent align="end" className="w-[480px] p-3 space-y-3">
                                {/* Config row */}
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-muted-foreground shrink-0">Max unique values:</span>
                                    <Input
                                        type="number"
                                        min={1}
                                        max={100}
                                        value={maxUniqueValues}
                                        onChange={(e) => setMaxUniqueValues(Math.max(1, Number(e.target.value) || 1))}
                                        className="h-7 w-16 text-xs"
                                    />
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Info className="h-3.5 w-3.5 text-muted-foreground cursor-help shrink-0" />
                                            </TooltipTrigger>
                                            <TooltipContent side="left" className="max-w-[260px] text-xs leading-relaxed">
                                                A column appears as a dropdown filter only when it has <strong>at most this many distinct values</strong>.
                                                Keep it low (≤10) for strictly categorical columns. Raise it for semi-categorical columns.
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                    <span className="text-xs text-muted-foreground">
                                        {groupableColumns.length > 0
                                            ? `· ${groupableColumns.length} column${groupableColumns.length !== 1 ? "s" : ""} detected`
                                            : "· no groupable columns found"}
                                    </span>
                                </div>
                                {/* Column chips */}
                                {groupableColumns.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5 max-h-64 overflow-y-auto">
                                        {groupableColumns.map((col) => (
                                            <DropdownLabelFilter
                                                key={col.id}
                                                column={col.id}
                                                options={col.options}
                                                selected={dropdownFilters[col.id] ?? []}
                                                onToggle={(val) => toggleDropdownFilter(col.id, val)}
                                                onClear={() => {
                                                    const next = { ...dropdownFilters }
                                                    delete next[col.id]
                                                    setDropdownFilters(next)
                                                }}
                                            />
                                        ))}
                                    </div>
                                )}
                                {hasActiveDropdownFilters && (
                                    <div className="border-t pt-2 flex justify-end">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setDropdownFilters({})}
                                            className="h-7 gap-1 text-xs px-2 text-muted-foreground"
                                        >
                                            <X className="h-3 w-3" /> Clear all filters
                                        </Button>
                                    </div>
                                )}
                            </PopoverContent>
                        </Popover>

                        {/* Column filters toggle */}
                        <Button
                            variant={advancedFilters ? "default" : "outline"}
                            size="sm"
                            onClick={() => setAdvancedFilters(!advancedFilters)}
                            className="gap-1 h-7 text-xs px-2 shrink-0"
                        >
                            <Filter className="h-3 w-3" />
                            Filters
                            {columnFilters.length > 0 && (
                                <Badge className="ml-0.5 h-4 min-w-4 px-1 text-[10px] rounded-full">{columnFilters.length}</Badge>
                            )}
                        </Button>

                        {/* Clear column filters */}
                        {columnFilters.length > 0 && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setColumnFilters([])}
                                className="h-7 gap-1 text-xs px-2 text-muted-foreground shrink-0"
                            >
                                <SlidersHorizontal className="h-3 w-3" />
                                Clear
                            </Button>
                        )}
                    </div>

                    {/* Active filter pills — Kibana-style: only visible when filters are applied */}
                    {hasActiveDropdownFilters && (
                        <div className="flex items-center gap-1.5 flex-wrap">
                            {Object.entries(dropdownFilters)
                                .filter(([, vals]) => vals.length > 0)
                                .flatMap(([col, vals]) =>
                                    vals.map((val) => (
                                        <Badge
                                            key={`${col}:${val}`}
                                            variant="secondary"
                                            className="gap-1 text-xs h-6 px-2 font-normal"
                                        >
                                            <span className="text-muted-foreground">{col}:</span>
                                            <span>{val}</span>
                                            <button
                                                className="ml-0.5 hover:text-foreground text-muted-foreground"
                                                onClick={() => toggleDropdownFilter(col, val)}
                                            >
                                                <X className="h-2.5 w-2.5" />
                                            </button>
                                        </Badge>
                                    ))
                                )}
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setDropdownFilters({})}
                                className="h-6 gap-1 text-xs px-2 text-muted-foreground shrink-0"
                            >
                                <X className="h-3 w-3" /> Clear all
                            </Button>
                        </div>
                    )}

                    {/* Table */}
                    <div className="rounded-md border overflow-hidden min-w-0">
                        {/* Single scroll container — horizontal + vertical — so the sticky thead
                            scrolls horizontally with the body, avoiding misalignment with filters */}
                        <div className="overflow-auto max-h-[calc(100vh-20rem)]">
                            <Table style={{ minWidth: "max-content" }}>
                                <TableHeader className="sticky top-0 z-10">
                                    {table.getHeaderGroups().map((hg) => (
                                        <TableRow key={hg.id} className="border-b hover:bg-transparent">
                                            {hg.headers.map((header) => (
                                                <TableHead
                                                    key={header.id}
                                                    className="bg-card font-semibold text-xs tracking-wide px-3 border-b"
                                                    style={{ minWidth: `${header.column.columnDef.minSize ?? 120}px` }}
                                                >
                                                    {/* Sortable header button */}
                                                    <button
                                                        className="flex items-center gap-1 w-full text-left group select-none"
                                                        onClick={header.column.getToggleSortingHandler()}
                                                        title={`Sort by ${header.column.id}`}
                                                    >
                                                        <span className="truncate flex-1">
                                                            {flexRender(header.column.columnDef.header, header.getContext())}
                                                        </span>
                                                        {header.column.getIsSorted() === "asc" ? (
                                                            <ArrowUp className="h-3 w-3 shrink-0 text-primary" />
                                                        ) : header.column.getIsSorted() === "desc" ? (
                                                            <ArrowDown className="h-3 w-3 shrink-0 text-primary" />
                                                        ) : (
                                                            <ArrowUpDown className="h-3 w-3 shrink-0 opacity-0 group-hover:opacity-40 transition-opacity" />
                                                        )}
                                                    </button>
                                                    {advancedFilters && (
                                                        <ColumnFilter columnId={header.column.id} table={table} />
                                                    )}
                                                </TableHead>
                                            ))}
                                        </TableRow>
                                    ))}
                                </TableHeader>
                                <TableBody>
                                    {table.getRowModel().rows.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={headers.length} className="h-24 text-center text-muted-foreground">
                                                No rows match your filters.
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        table.getRowModel().rows.map((row) => (
                                            <TableRow key={row.id}>
                                                {row.getVisibleCells().map((cell) => (
                                                    <TableCell key={cell.id} className="px-3 text-sm font-mono">
                                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                                    </TableCell>
                                                ))}
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <span>Rows per page:</span>
                            <Select value={String(pageSize)} onValueChange={(v) => setPageSize(Number(v))}>
                                <SelectTrigger className="h-7 w-24 text-xs">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {[10, 25, 50, 100, 250].map((s) => (
                                        <SelectItem key={s} value={String(s)} className="text-xs">{s}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <span>
                            Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
                        </span>

                        <div className="flex items-center gap-1">
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-7 w-7"
                                onClick={() => table.setPageIndex(0)}
                                disabled={!table.getCanPreviousPage()}
                            >
                                <ChevronsLeft className="h-3.5 w-3.5" />
                            </Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-7 w-7"
                                onClick={() => table.previousPage()}
                                disabled={!table.getCanPreviousPage()}
                            >
                                <ChevronLeft className="h-3.5 w-3.5" />
                            </Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-7 w-7"
                                onClick={() => table.nextPage()}
                                disabled={!table.getCanNextPage()}
                            >
                                <ChevronRight className="h-3.5 w-3.5" />
                            </Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-7 w-7"
                                onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                                disabled={!table.getCanNextPage()}
                            >
                                <ChevronsRight className="h-3.5 w-3.5" />
                            </Button>
                        </div>
                    </div>
                    </div>{/* end flex-1 main area */}
                </div>
            )}
        </div>
    )
}
