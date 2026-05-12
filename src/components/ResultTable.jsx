const ResultTable = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="text-center text-gray-400 py-10">
        No data found
      </div>
    )
  }

  const headers = Object.keys(data[0])

  return (
    <div className="overflow-auto rounded-2xl border border-white/10 mt-6">
      <table className="w-full text-left border-collapse">
        <thead className="bg-white/10 backdrop-blur-md">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                className="p-4 text-sm uppercase tracking-wider text-blue-300"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, index) => (
            <tr
              key={index}
              className="border-t border-white/10 hover:bg-white/5 transition-all"
            >
              {headers.map((header) => (
                <td
                  key={header}
                  className="p-4 text-gray-200"
                >
                  {String(row[header])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ResultTable