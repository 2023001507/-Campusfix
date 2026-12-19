import { useSearchParams } from "react-router-dom";
import { useData } from "../services/api";
import { Header, Rows, Wait } from "../components/Common";
export default function List({ choices }) {
  const [params, set] = useSearchParams();
  const { data, error } = useData("/complaints?" + params);
  function field(name) {
    return {
      value: params.get(name) || "",
      onChange: (e) => {
        const next = new URLSearchParams(params);
        if (e.target.value) next.set(name, e.target.value);
        else next.delete(name);
        set(next, { replace: true });
      },
    };
  }
  return (
    <>
      <Header
        title="All Complaints"
        subtitle="Open a complaint to view details, edit or update its status."
      />
      <section>
        <div className="filters">
          <input
            type="search"
            maxLength={120}
            aria-label="Search"
            placeholder="Search title or reference"
            {...field("search")}
          />
          {Object.entries(choices).map(([name, values]) => (
            <select aria-label={name} key={name} {...field(name)}>
              <option value="">
                {
                  {
                    category: "All categories",
                    status: "All statuses",
                    priority: "All priorities",
                  }[name]
                }
              </option>
              {values.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          ))}
          <select aria-label="Sort" {...field("sort")}>
            <option value="">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
          <button onClick={() => set({})}>Clear filters</button>
        </div>
        {data ? (
          <>
            <p>{data.length} results</p>
            <Rows items={data} />
          </>
        ) : (
          <Wait error={error} />
        )}
      </section>
    </>
  );
}
