import React, { useState,} from "react";
import "./Header.css";

export interface FilterState {
  field: string;
  value: string;
}

export interface ColumnDef {
  key: string;
  label: string;
}

interface GridHeaderProps {
  title: string;
  columns: ColumnDef[];
  activeFilter: FilterState;
  onFilterApply: (filter: FilterState) => void;
  onSearchChange: (term: string) => void;
  searchTerm: string;
  totalItems: number;
  onCreateClick: () => void;
}

const GridHeader: React.FC<GridHeaderProps> = ({
  title,
  columns,
  activeFilter,
  onFilterApply,
  onSearchChange,
  searchTerm,
  totalItems,
  onCreateClick,
}) => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [pendingField, setPendingField] = useState(activeFilter.field);
  const [pendingValue, setPendingValue] = useState(activeFilter.value);


  const handleApply = () => {
    onFilterApply({ field: pendingField, value: pendingValue });
    setFilterOpen(false);
  };

  const handleClear = () => {
    setPendingField("");
    setPendingValue("");
    onFilterApply({ field: "", value: "" });
    setFilterOpen(false);
  };

  const handleOpenFilter = () => {
    setPendingField(activeFilter.field);
    setPendingValue(activeFilter.value);
    setFilterOpen((prev) => !prev);
  };

  return (
    <div className="gh-container">
      <div >
        <span className="gh-title">{title}</span>
        <span className="gh-count">{totalItems} items</span>
      </div>

      <div className="gh-right">
        <input
          className="gh-search"
          type="search"
          placeholder="Search by title…"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />

        <div >
          <button
            className={"gh-filter-btn"}
            onClick={handleOpenFilter}
          >
            Filters
          </button>

          {filterOpen && (
            <div  className="gh-modal">
              <div className="gh-modal-header">
                <span className="gh-modal-title">Filter Tasks</span>
                <button className="gh-modal-close" onClick={() => setFilterOpen(false)} >× </button>
              </div>

              <div >
                <label >Filter by field</label>
                <select 
                  className="gh-modal-select"
                  value={pendingField}
                  onChange={(e) => { setPendingField(e.target.value); setPendingValue(""); }}
                >
                  <option value="">— Select column —</option>
                  {columns.map((col) => (
                    <option key={col.key} value={col.key}>{col.label}</option>
                  ))}
                </select>

                <label >Filter by value</label>
                <input
                 
                  className="gh-modal-input"
                  type="text"
                  value={pendingValue}
                  disabled={!pendingField}
                  placeholder={ "Enter value" }
                  onChange={(e) => setPendingValue(e.target.value)}
                />
              </div>

              <div >
                <button className="gh-modal-btn-clear" onClick={handleClear}>Clear</button>
                <button className="gh-modal-btn-apply" onClick={handleApply}>Apply</button>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          className="gh-create-btn"
          onClick={onCreateClick}
        >
          Create Task
        </button>
      </div>
    </div>
  );
};

export default GridHeader;
