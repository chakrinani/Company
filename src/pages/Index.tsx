import { useState, useMemo } from "react";
import { mockCompanies, Company } from "@/data/mockCompanies";
import { CompanyCard } from "@/components/CompanyCard";
import { CompanyFilters } from "@/components/CompanyFilters";
import { CompanyPagination } from "@/components/CompanyPagination";
import { Building2, Sparkles } from "lucide-react";

const ITEMS_PER_PAGE = 12;

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedSize, setSelectedSize] = useState("all");
  const [sortBy, setSortBy] = useState("name-asc");
  const [currentPage, setCurrentPage] = useState(1);

  // Filter and sort companies
  const filteredAndSortedCompanies = useMemo(() => {
    let filtered = mockCompanies.filter((company) => {
      const matchesSearch = company.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesIndustry =
        selectedIndustry === "all" || company.industry === selectedIndustry;
      const matchesLocation =
        selectedLocation === "all" || company.location === selectedLocation;
      const matchesSize =
        selectedSize === "all" || company.size === selectedSize;

      return (
        matchesSearch && matchesIndustry && matchesLocation && matchesSize
      );
    });

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        case "newest":
          return b.founded - a.founded;
        case "oldest":
          return a.founded - b.founded;
        case "size-asc":
          return getSizeValue(a.size) - getSizeValue(b.size);
        case "size-desc":
          return getSizeValue(b.size) - getSizeValue(a.size);
        default:
          return 0;
      }
    });

    return filtered;
  }, [
    searchQuery,
    selectedIndustry,
    selectedLocation,
    selectedSize,
    sortBy,
  ]);

  // Pagination
  const totalPages = Math.ceil(
    filteredAndSortedCompanies.length / ITEMS_PER_PAGE
  );
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedCompanies = filteredAndSortedCompanies.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  // Helper function to get numeric value for size comparison
  const getSizeValue = (size: string): number => {
    if (size === "1-50") return 25;
    if (size === "51-200") return 125;
    if (size === "201-500") return 350;
    if (size === "501-1000") return 750;
    if (size === "1000+") return 2000;
    return 0;
  };

  const handleReset = () => {
    setSearchQuery("");
    setSelectedIndustry("all");
    setSelectedLocation("all");
    setSelectedSize("all");
    setSortBy("name-asc");
    setCurrentPage(1);
  };

  // Reset to page 1 when filters change
  const handleFilterChange = (setter: (value: string) => void) => {
    return (value: string) => {
      setter(value);
      setCurrentPage(1);
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm bg-background/80 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Company Directory
              </h1>
              <p className="text-sm text-muted-foreground">
                Discover and explore leading companies
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Filters */}
        <div className="mb-8">
          <CompanyFilters
            searchQuery={searchQuery}
            onSearchChange={handleFilterChange(setSearchQuery)}
            selectedIndustry={selectedIndustry}
            onIndustryChange={handleFilterChange(setSelectedIndustry)}
            selectedLocation={selectedLocation}
            onLocationChange={handleFilterChange(setSelectedLocation)}
            selectedSize={selectedSize}
            onSizeChange={handleFilterChange(setSelectedSize)}
            sortBy={sortBy}
            onSortChange={handleFilterChange(setSortBy)}
            onReset={handleReset}
          />
        </div>

        {/* Results Count */}
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-5 h-5 text-primary" />
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{paginatedCompanies.length}</span> of{" "}
            <span className="font-semibold text-foreground">{filteredAndSortedCompanies.length}</span> companies
          </p>
        </div>

        {/* Company Grid */}
        {paginatedCompanies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedCompanies.map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
              <Building2 className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No companies found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters or search query
            </p>
          </div>
        )}

        {/* Pagination */}
        {paginatedCompanies.length > 0 && (
          <CompanyPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </main>
    </div>
  );
};

export default Index;
