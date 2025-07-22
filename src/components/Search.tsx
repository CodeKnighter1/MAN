// Search.tsx
import { Input } from "@/components/ui/input";
import { IoIosSearch, IoMdClose } from "react-icons/io";
import React from "react";

interface SearchProps {
  value: string;
  onChange: (value: string) => void;
}

const Search: React.FC<SearchProps> = ({ value, onChange }) => {
  return (
    <form className="w-full flex sm:flex-row items-center gap-4 pt-1 bg-background shadow-md">
      <div className="relative w-full sm:max-w-[100%]">
        {/* 🔍 Search icon */}
        <IoIosSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-xl text-muted-foreground" />

        {/* 📝 Input field */}
        <Input
          placeholder="Searching..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full text-base h-[52px] md:h-[50px] pl-10 pr-10 mb-1 rounded-3xl shadow-none bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
        />

        {/* ❌ Clear icon */}
        {value && (
          <IoMdClose
            className="cursor-pointer text-xl text-muted-foreground absolute top-1/2 right-3 -translate-y-1/2 hover:text-destructive transition"
            onClick={() => onChange("")}
          />
        )}
      </div>
    </form>
  );
};

export default Search;
// Usage example in a component