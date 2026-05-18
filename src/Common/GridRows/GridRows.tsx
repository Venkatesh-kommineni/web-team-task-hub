import React from "react";
import "./GridRow.css";
import ActionMenu from "../../components/ActionMenu";


const GridRows: React.FC = ({ columns, rows, onRowDelete }) => {
  if (rows.length === 0) {
    return (
      <div>
        No records match your search or filter criteria.
      </div>
    );
  }

  return (
    <div >
      <table  >
        <thead >
          <tr>
            {columns.map((col) => (
              <th key={col.key} >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
            >
              {columns.map((col) => (
                <td key={col.key} className="gr-td">
                  {col.key === "id" ? (
                    <div >
                      <span>{row[col.key]}</span>
                      {onRowDelete && (
                        <ActionMenu
                          taskId={row.id}
                          onDelete={onRowDelete}
                        />
                      )}
                    </div>
                  ) : (
                    row[col.key] 
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GridRows;
