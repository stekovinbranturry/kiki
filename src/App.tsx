import { useState } from "react";
import "./App.css";

const SLOTS_PER_DAY = 5;
const PAGE_OPTIONS = [
  { label: "3页", daysPerPage: 11, rowHeight: "17px", printRowHeight: "4.5mm" },
  { label: "4页", daysPerPage: 8, rowHeight: "24px", printRowHeight: "6.5mm" },
] as const;
type Tab = "schedule" | "booking";

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getWeekday(year: number, month: number, day: number) {
  const weekdays = ["日", "一", "二", "三", "四", "五", "六"];
  return weekdays[new Date(year, month, day).getDay()];
}

function chunkDays(total: number, perPage: number): number[][] {
  const chunks: number[][] = [];
  for (let start = 1; start <= total; start += perPage) {
    const end = Math.min(start + perPage - 1, total);
    const days: number[] = [];
    for (let d = start; d <= end; d++) days.push(d);
    chunks.push(days);
  }
  return chunks;
}

function App() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [tab, setTab] = useState<Tab>("schedule");
  const [pageOption, setPageOption] = useState(1);

  const daysInMonth = getDaysInMonth(year, month);
  const pages = chunkDays(daysInMonth, PAGE_OPTIONS[pageOption].daysPerPage);

  function shiftMonth(delta: number) {
    const d = new Date(year, month + delta, 1);
    setYear(d.getFullYear());
    setMonth(d.getMonth());
  }

  const title = `${year}年${month + 1}月`;

  const opt = PAGE_OPTIONS[pageOption];
  const cssVars = {
    "--row-height": opt.rowHeight,
    "--print-row-height": opt.printRowHeight,
  } as React.CSSProperties;

  return (
    <div style={cssVars}>
      <div className="controls no-print">
        <div className="month-nav">
          <button onClick={() => shiftMonth(-1)}>◀</button>
          <span>{title}</span>
          <button onClick={() => shiftMonth(1)}>▶</button>
        </div>
        <div className="tabs">
          <button
            className={tab === "schedule" ? "tab active" : "tab"}
            onClick={() => setTab("schedule")}
          >
            上课记录表
          </button>
          <button
            className={tab === "booking" ? "tab active" : "tab"}
            onClick={() => setTab("booking")}
          >
            约课信息表
          </button>
        </div>
        <div className="tabs">
          {PAGE_OPTIONS.map((opt, i) => (
            <button
              key={i}
              className={pageOption === i ? "tab active" : "tab"}
              onClick={() => setPageOption(i)}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <button className="print-btn" onClick={() => window.print()}>
          打印
        </button>
      </div>

      {tab === "schedule" &&
        pages.map((days, pageIdx) => {
          const isLast = pageIdx === pages.length - 1;
          return (
            <div className="page" key={pageIdx}>
              <div className="header">
                <h1>
                  {title} 上课记录表（{pageIdx + 1}/{pages.length}）
                </h1>
              </div>

              <table className="schedule-table">
                <thead>
                  <tr>
                    <th className="col-date">日期</th>
                    <th className="col-time">时间段</th>
                    <th className="col-type">课程类型</th>
                    <th className="col-count">人数</th>
                    <th className="col-member">会员</th>
                    <th className="col-salary">工资</th>
                  </tr>
                </thead>
                <tbody>
                  {days.map((day) => {
                    const weekday = getWeekday(year, month, day);
                    return Array.from({ length: SLOTS_PER_DAY }, (_, slot) => (
                      <tr key={`${day}-${slot}`}>
                        {slot === 0 && (
                          <td className="date-cell" rowSpan={SLOTS_PER_DAY}>
                            {month + 1}/{day}
                            <br />
                            <span
                              style={{ fontWeight: 400, fontSize: "10px" }}
                            >
                              周{weekday}
                            </span>
                          </td>
                        )}
                        <td className="time-cell" />
                        <td className="type-cell" />
                        <td className="count-cell" />
                        <td className="member-cell" />
                        <td className="salary-cell" />
                      </tr>
                    ));
                  })}
                  {isLast && (
                    <tr>
                      <td className="summary-cell" colSpan={5}>
                        合计
                      </td>
                      <td className="summary-cell" />
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          );
        })}

      {tab === "booking" &&
        pages.map((days, pageIdx) => (
          <div className="page" key={`booking-${pageIdx}`}>
            <div className="header">
              <h1>
                {title} 约课信息表（{pageIdx + 1}/{pages.length}）
              </h1>
            </div>

            <table className="schedule-table booking-table">
              <thead>
                <tr>
                  <th className="bk-date">日期</th>
                  <th className="bk-time">时间段</th>
                  <th className="bk-room">教室</th>
                  <th className="bk-member">会员</th>
                  <th className="bk-price">价格</th>
                </tr>
              </thead>
              <tbody>
                {days.map((day) => {
                  const weekday = getWeekday(year, month, day);
                  return Array.from({ length: SLOTS_PER_DAY }, (_, slot) => (
                    <tr key={`${day}-${slot}`}>
                      {slot === 0 && (
                        <td className="date-cell" rowSpan={SLOTS_PER_DAY}>
                          {month + 1}/{day}
                          <br />
                          <span style={{ fontWeight: 400, fontSize: "10px" }}>
                            周{weekday}
                          </span>
                        </td>
                      )}
                      <td className="time-cell" />
                      <td className="time-cell" />
                      <td className="time-cell" />
                      <td className="time-cell" />
                    </tr>
                  ));
                })}
              </tbody>
            </table>
          </div>
        ))}
    </div>
  );
}

export default App;
