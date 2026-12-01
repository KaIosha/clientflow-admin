import { useState } from "react";
import CustomerTable from "../components/CustomerTable";
import "../styles/Customers.css";

const FILTERS = ["All", "Active", "Inactive"];
const PER_PAGE = 8;

const Customers = ({ customers, onDelete }) => {
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const filteredCustomers = customers.filter((customer) => {
    const matchesStatus = filter === "All" || customer.status === filter;
    const matchesSearch = customer.name
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCustomers.length / PER_PAGE),
  );
  const start = (page - 1) * PER_PAGE;
  const pageCustomers = filteredCustomers.slice(start, start + PER_PAGE);

  const changeFilter = (option) => {
    setFilter(option);
    setPage(1);
  };



  const prevPage = () => setPage((p) => Math.max(1, p - 1));
  const nextPage = () => setPage((p) => Math.min(totalPages, p + 1));

  return (
    <div className="customers-page">
      <div className="customers-header">
        <h1 className="customers-title">Customers</h1>

        <input
          className="customer-search"
          type="text"
          placeholder="Search customers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filter-buttons">
          {FILTERS.map((option) => (
            <button
              key={option}
              className={`filter-btn ${filter === option ? "active" : ""}`}
              onClick={() => changeFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <CustomerTable customers={pageCustomers} onDelete={onDelete} />

      <div className="pagination">
        <button className="page-btn" onClick={prevPage} disabled={page === 1}>
          Prev
        </button>
        <span className="page-info">
          Page {page} of {totalPages}
        </span>
        <button
          className="page-btn"
          onClick={nextPage}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Customers;
