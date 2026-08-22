"use client"

import React, { useEffect, useState } from "react"
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { Search, Trash2, User } from "lucide-react"

import { fetchClients } from "@/lib/fetchClients"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import MangeUser from "@/components/skeleton/MangeUser"
import EditClient from "@/components/superAdmin/EditClient"
import ViewClient from "@/components/superAdmin/ViewClient"

// ========================================
// Client Type
// ========================================

type Client = {
  _id: string
  clientName: string
  email: string
  phone: string
}

// ========================================
// Columns
// ========================================

const getColumns = (
  handleDelete: (clientId: string) => void
): ColumnDef<Client>[] => [
  // ======================================
  // Client Name
  // ======================================

  {
    accessorKey: "clientName",

    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          className="p-0"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          <span className="pr-2 text-left">ClientName</span>

          <svg
            width="6"
            height="9"
            viewBox="0 0 6 9"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.08711 4L4.91289 4C5.34007 4 5.57052 3.49894 5.29252 3.1746L3.37963 0.942899C3.18008 0.710094 2.81992 0.710094 2.62037 0.942899L0.707482 3.1746C0.429479 3.49894 0.659934 4 1.08711 4Z"
              fill="#6E28D4"
            />

            <path
              d="M4.91289 5H1.08711C0.659934 5 0.429479 5.50106 0.707482 5.8254L2.62037 8.0571C2.81992 8.28991 3.18008 8.28991 3.37963 8.0571L5.29252 5.8254C5.57052 5.50106 5.34007 5 4.91289 5Z"
              fill="#A5A6F6"
            />
          </svg>
        </Button>
      )
    },

    cell: ({ row }) => <div>{row.getValue("clientName")}</div>,
  },

  // ======================================
  // Email
  // ======================================

  {
    accessorKey: "email",

    header: "Email",

    cell: ({ row }) => <div>{row.getValue("email")}</div>,
  },

  // ======================================
  // Phone
  // ======================================

  {
    accessorKey: "phone",

    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          className="p-0"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          <span className="pr-2 text-left">Phone</span>

          <svg
            width="6"
            height="9"
            viewBox="0 0 6 9"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.08711 4L4.91289 4C5.34007 4 5.57052 3.49894 5.29252 3.1746L3.37963 0.942899C3.18008 0.710094 2.81992 0.710094 2.62037 0.942899L0.707482 3.1746C0.429479 3.49894 0.659934 4 1.08711 4Z"
              fill="#6E28D4"
            />

            <path
              d="M4.91289 5H1.08711C0.659934 5 0.429479 5.50106 0.707482 5.8254L2.62037 8.0571C2.81992 8.28991 3.18008 8.28991 3.18008 8.0571L5.29252 5.8254C5.57052 5.50106 5.34007 5 4.91289 5Z"
              fill="#A5A6F6"
            />
          </svg>
        </Button>
      )
    },

    cell: ({ row }) => <div>{row.getValue("phone")}</div>,
  },

  // ======================================
  // Actions
  // ======================================

  {
    accessorKey: "action",

    header: "Action",

    cell: ({ row }) => (
      <div className="flex justify-center">
        {/* View */}

        <div className="px-1 cursor-pointer">
          <ViewClient id={row.original._id} />
        </div>

        {/* Edit */}

        <div className="px-1 cursor-pointer">
          <EditClient id={row.original._id} />
        </div>

        {/* Delete */}

        <div>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button type="button" className="px-1 cursor-pointer">
                <Trash2 className="w-[20px] text-red-600" />
              </button>
            </AlertDialogTrigger>

            <AlertDialogContent className="bg-white">
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>

                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the
                  client and remove data from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>

              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>

                <AlertDialogAction
                  className="bg-[#ff0909]"
                  onClick={() => handleDelete(row.original._id)}
                >
                  Remove
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    ),
  },
]

// ========================================
// Manage Client
// ========================================

export default function ManageClient() {
  // ======================================
  // Client Data
  // ======================================

  const [data, setData] = useState<Client[]>([])

  const [isLoading, setIsLoading] = useState(true)

  // ======================================
  // Fetch Clients
  // ======================================

  useEffect(() => {
    fetchClients("SuperAdmin")
      .then((apiData) => {
        console.log(apiData)

        setData(apiData || [])

        setIsLoading(false)
      })

      .catch((error) => {
        console.error("Error in component:", error)

        setIsLoading(false)
      })
  }, [])

  // ======================================
  // Delete Client
  // ======================================

  const handleDelete = React.useCallback(async (clientId: string) => {
    try {
      const res = await fetch(`/api/client?id=${clientId}`, {
        method: "DELETE",
      })

      if (!res.ok) {
        throw new Error("Failed to delete client")
      }

      // ==================================
      // Remove deleted client from state
      // ==================================

      setData((currentClients) =>
        currentClients.filter((client) => client._id !== clientId)
      )
    } catch (error) {
      console.error("Delete client error:", error)
    }
  }, [])

  // ======================================
  // Table State
  // ======================================

  const [sorting, setSorting] = React.useState<SortingState>([])

  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  )

  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({})

  const [rowSelection, setRowSelection] = React.useState({})

  // ======================================
  // Columns
  // ======================================

  const columns = React.useMemo(() => getColumns(handleDelete), [handleDelete])

  // ======================================
  // React Table
  // ======================================

  const table = useReactTable({
    data,

    columns,

    onSortingChange: setSorting,

    onColumnFiltersChange: setColumnFilters,

    getCoreRowModel: getCoreRowModel(),

    getPaginationRowModel: getPaginationRowModel(),

    getSortedRowModel: getSortedRowModel(),

    getFilteredRowModel: getFilteredRowModel(),

    onColumnVisibilityChange: setColumnVisibility,

    onRowSelectionChange: setRowSelection,

    state: {
      sorting,

      columnFilters,

      columnVisibility,

      rowSelection,
    },
  })

  // ======================================
  // Loading
  // ======================================

  if (isLoading) {
    return (
      <div className="container">
        <MangeUser />
      </div>
    )
  }

  // ======================================
  // UI
  // ======================================

  return (
    <div className="container min-w-11/12">
      <h1 className="text-2xl">Manage Clients</h1>

      {/* =================================
          Search
      ================================= */}

      <div className="flex items-center w-full py-4">
        <div className="flex items-center justify-start w-full px-3 bg-white border rounded-md">
          <Search className="text-primary size-5" />

          <Input
            placeholder="Search client..."
            value={
              (table.getColumn("clientName")?.getFilterValue() as string) ?? ""
            }
            onChange={(event) =>
              table.getColumn("clientName")?.setFilterValue(event.target.value)
            }
            className="w-full border-0 rounded-none"
          />
        </div>
      </div>

      {/* =================================
          Table
      ================================= */}

      <div>
        <Table className="w-full border-separate dataTable userTable caption-bottom border-spacing-y-2">
          <TableHeader className="bg-transparent">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  className="border-color-[#E9EFF4] mb-10 overflow-hidden rounded-md border shadow-md"
                  key={row.id}
                  data-state={row.getIsSelected()}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={`p-2 px-4 ${
                        cell.column.id === "clientName"
                          ? "font-semibold h-full capitalize cursor-pointer text-primary flex items-center gap-x-[5px] pt-3 pb-3"
                          : "h-full"
                      }`}
                    >
                      {cell.column.id === "clientName" && (
                        <div className="w-[20px] h-full">
                          <User className="w-[20px] h-[20px] rounded-full" />
                        </div>
                      )}

                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* =================================
          Pagination
      ================================= */}

      <div className="flex items-center justify-end py-4 space-x-2">
        <div className="flex-1 text-sm text-muted-foreground" />

        <div className="space-x-2">
          <Button
            className="w-[100px]"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>

          <Button
            className="w-[100px]"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
