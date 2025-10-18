import { Search, Filter, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { industries, locations, companySizes } from "@/data/mockCompanies";

interface CompanyFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedIndustry: string;
  onIndustryChange: (value: string) => void;
  selectedLocation: string;
  onLocationChange: (value: string) => void;
  selectedSize: string;
  onSizeChange: (value: string) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  onReset: () => void;
}

export const CompanyFilters = ({
  searchQuery,
  onSearchChange,
  selectedIndustry,
  onIndustryChange,
  selectedLocation,
  onLocationChange,
  selectedSize,
  onSizeChange,
  sortBy,
  onSortChange,
  onReset,
}: CompanyFiltersProps) => {
  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search companies..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 h-12 bg-card border-border/50 focus:border-primary transition-colors"
        />
      </div>

      {/* Filters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
        {/* Industry Filter */}
        <Select value={selectedIndustry} onValueChange={onIndustryChange}>
          <SelectTrigger className="bg-card border-border/50 h-11">
            <Filter className="w-4 h-4 mr-2 text-primary/70" />
            <SelectValue placeholder="Industry" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-border">
            <SelectItem value="all">All Industries</SelectItem>
            {industries.map((industry) => (
              <SelectItem key={industry} value={industry}>
                {industry}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Location Filter */}
        <Select value={selectedLocation} onValueChange={onLocationChange}>
          <SelectTrigger className="bg-card border-border/50 h-11">
            <Filter className="w-4 h-4 mr-2 text-primary/70" />
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-border">
            <SelectItem value="all">All Locations</SelectItem>
            {locations.map((location) => (
              <SelectItem key={location} value={location}>
                {location}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Company Size Filter */}
        <Select value={selectedSize} onValueChange={onSizeChange}>
          <SelectTrigger className="bg-card border-border/50 h-11">
            <Filter className="w-4 h-4 mr-2 text-primary/70" />
            <SelectValue placeholder="Company Size" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-border">
            <SelectItem value="all">All Sizes</SelectItem>
            {companySizes.map((size) => (
              <SelectItem key={size} value={size}>
                {size} employees
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Sort By */}
        <Select value={sortBy} onValueChange={onSortChange}>
          <SelectTrigger className="bg-card border-border/50 h-11">
            <SlidersHorizontal className="w-4 h-4 mr-2 text-primary/70" />
            <SelectValue placeholder="Sort By" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-border">
            <SelectItem value="name-asc">Name (A-Z)</SelectItem>
            <SelectItem value="name-desc">Name (Z-A)</SelectItem>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="oldest">Oldest First</SelectItem>
            <SelectItem value="size-asc">Size (Smallest)</SelectItem>
            <SelectItem value="size-desc">Size (Largest)</SelectItem>
          </SelectContent>
        </Select>

        {/* Reset Button */}
        <Button
          onClick={onReset}
          variant="outline"
          className="h-11 border-border/50 hover:bg-muted/50 transition-colors"
        >
          Reset Filters
        </Button>
      </div>
    </div>
  );
};
