import { useLocation } from "react-router-dom";

const SearchResultsPage = () => {
  const location = useLocation();
  const results = location.state?.results || [];
  const query = new URLSearchParams(location.search).get("q");

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-xl font-bold mb-4 text-primary">
        Search Results for "{query}"
      </h2>

      {results.length === 0 ? (
        <p className="text-gray-500">No results found.</p>
      ) : (
        <ul className="space-y-4">
          {results.map((item) => (
            <li
              key={item._id}
              className="bg-white p-4 rounded-lg shadow flex flex-col gap-1"
            >
              <p className="font-semibold text-gray-800">{item.name}</p>
              {item.email && (
                <p className="text-sm text-gray-600">Email: {item.email}</p>
              )}
              {item.role && (
                <span className="text-xs text-white bg-primary px-2 py-0.5 rounded-full w-fit">
                  {item.role}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchResultsPage;
