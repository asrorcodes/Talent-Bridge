"use client";

import { useEffect, useState } from "react";
import { adminTalents } from "../api/adminTalentsApi";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Trash2 } from "lucide-react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useRouter } from "next/navigation";

// Talent ma'lumotlari uchun interface
interface TalentRole {
  name: string;
}

interface Talent {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  countryName: string;
  status: string;
  roles: TalentRole[];
}

const TalentsPage = () => {
  const [talents, setTalents] = useState<Talent[]>([]);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const fetchTalents = async () => {
    setLoading(true);
    try {
      const res = await adminTalents(page, size, search);
      setTalents(res?.data?.content || []);
      setTotalPages(res?.data?.totalPages || 0);
      setTotalElements(res?.data?.totalElements || 0);
    } catch (error) {
      console.error("Talents yuklashda xatolik:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTalents();
  }, [page, size, search]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 0 && newPage < totalPages) setPage(newPage);
  };

  // Pagination sahifalarini hisoblash
  const getPageNumbers = () => {
    const pageNumbers: number[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      // Barcha sahifalarni ko'rsatish
      for (let i = 0; i < totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      // Chegaraviy sahifalarni ko'rsatish
      if (page < 3) {
        // Dastlabki sahifalar
        for (let i = 0; i < maxVisiblePages - 1; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push(-1); // Ellipsis
        pageNumbers.push(totalPages - 1); // Oxirgi sahifa
      } else if (page > totalPages - 4) {
        // Oxirgi sahifalar
        pageNumbers.push(0); // Birinchi sahifa
        pageNumbers.push(-1); // Ellipsis
        for (let i = totalPages - (maxVisiblePages - 1); i < totalPages; i++) {
          pageNumbers.push(i);
        }
      } else {
        // O'rtadagi sahifalar
        pageNumbers.push(0); // Birinchi sahifa
        pageNumbers.push(-1); // Ellipsis
        for (let i = page - 1; i <= page + 1; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push(-1); // Ellipsis
        pageNumbers.push(totalPages - 1); // Oxirgi sahifa
      }
    }

    return pageNumbers;
  };

  return (
    <div className="w-full flex flex-col gap-6 p-6">
      {/* Sarlavha */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">
          Talents Management
        </h1>
      </div>

      {/* Search bar */}
      <div className="w-full max-w-md relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-500" />
        <Input
          placeholder="Search by name, email or role..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(0); // Qidiruv boshlanganda sahifani 0 ga qaytarish
          }}
          className="pl-10 pr-4 py-2 bg-white rounded-xl shadow-sm border-slate-200 focus:border-blue-500 transition-colors"
        />
      </div>

      {/* Jadval */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="font-semibold text-slate-700">
                  #
                </TableHead>
                <TableHead className="font-semibold text-slate-700">
                  Name
                </TableHead>
                <TableHead className="font-semibold text-slate-700">
                  Role
                </TableHead>
                <TableHead className="font-semibold text-slate-700">
                  Email
                </TableHead>
                <TableHead className="font-semibold text-slate-700">
                  Country
                </TableHead>
                <TableHead className="font-semibold text-slate-700">
                  Status
                </TableHead>
                <TableHead className="font-semibold text-slate-700">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {talents.length > 0 ? (
                talents.map((talent, idx) => (
                  <TableRow
                    key={talent.id || idx}
                    onClick={() => router.push(`/admin/talents/${talent.id}`)}
                    className="hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <TableCell className="font-medium">
                      {page * size + idx + 1}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
                          {talent.firstName?.charAt(0)}
                          {talent.lastName?.charAt(0)}
                        </div>
                        <span>
                          {talent.firstName} {talent.lastName}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-md text-xs">
                        {talent.roles?.[0]?.name || "N/A"}
                      </span>
                    </TableCell>
                    <TableCell>{talent.email}</TableCell>
                    <TableCell>{talent.countryName || "N/A"}</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          talent.status === "READY_TO_OFFERS"
                            ? "bg-green-100 text-green-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {talent.status?.replace(/_/g, " ") || "N/A"}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="hover:bg-red-50"
                        onClick={(e) => {
                          e.stopPropagation(); // navigatsiyani to‘xtatadi
                          // delete logikasi shu yerda
                        }}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="text-center py-8 text-slate-500"
                  >
                    Hech qanday talent topilmadi
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 0 && (
        <div className="flex flex-col md:flex-row justify-between items-center mt-2 gap-4">
          <div className="text-sm text-slate-500">
            Showing {talents.length > 0 ? page * size + 1 : 0}–
            {Math.min((page + 1) * size, totalElements)} of {totalElements}{" "}
            results
          </div>

          <Pagination className="justify-end">
            <PaginationContent className="flex-wrap">
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => handlePageChange(page - 1)}
                  className={
                    page === 0
                      ? "pointer-events-none opacity-30"
                      : "cursor-pointer hover:bg-slate-100"
                  }
                />
              </PaginationItem>

              {getPageNumbers().map((pageNum, index) => (
                <PaginationItem key={index}>
                  {pageNum === -1 ? (
                    <PaginationEllipsis />
                  ) : (
                    <PaginationLink
                      isActive={page === pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={
                        page === pageNum
                          ? "bg-blue-500 text-white hover:bg-blue-600 hover:text-white"
                          : "hover:bg-slate-100"
                      }
                    >
                      {pageNum + 1}
                    </PaginationLink>
                  )}
                </PaginationItem>
              ))}

              <PaginationItem>
                <PaginationNext
                  onClick={() => handlePageChange(page + 1)}
                  className={
                    page + 1 >= totalPages
                      ? "pointer-events-none opacity-30"
                      : "cursor-pointer hover:bg-slate-100"
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
};

export default TalentsPage;
