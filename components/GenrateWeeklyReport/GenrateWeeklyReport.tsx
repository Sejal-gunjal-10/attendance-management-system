// // // "use client"

// // // import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin"

// // // export default function GenrateWeeklyReport({ weeklyreport, checkwiklyormonthlyreport, monthlywiseData }: any) {

// // //   const {authAdmin} = useAuthAdmin()
// // //   // Format date for report header
// // //   const formatDate = (dateString: any) => {
// // //     const date = new Date(dateString)
// // //     return date.toLocaleDateString("en-US", {
// // //       year: "numeric",
// // //       month: "long",
// // //       day: "numeric",
// // //     })
// // //   }

// // //   const allData = checkwiklyormonthlyreport ? weeklyreport : monthlywiseData

// // //    console.log("allData",allData)

// // //   if (!allData || allData?.length === 0) {
// // //     return (
// // //       <div className="text-center text-gray-500 py-10">
// // //         <p>No report data available.</p>
// // //       </div>
// // //     )
// // //   }

// // //   const startDate = allData[0]?.days[0]?.date
// // //   const endDate = allData[0]?.days[allData[0]?.days.length - 1]?.date

// // //   // Get current date for report generation
// // //   const today = new Date()
// // //   const reportDate = today.toLocaleDateString("en-US", {
// // //     year: "numeric",
// // //     month: "long",
// // //     day: "numeric",
// // //   })

// // //   // Print function

// // //   return (
// // //     <div className="w-full">

// // //       {/* Report Content */}
// // //       <div id="report-content" className="mx-auto max-w-6xl w-full p-8 bg-white print:p-4">
// // //         {/* School Header */}

// // //         {/* Report Title */}
// // //         <div className="text-center mb-8">
// // //           <h2 className="text-2xl font-bold text-gray-800 mb-3">
// // //              <div className="school-name text-3xl font-bold text-gray-800 mb-3">{authAdmin?.organizationName}</div>
// // //           </h2>
// // //           <div className="space-y-2">
// // //             <p className="text-lg font-semibold text-gray-700">{allData[0]?.Class} - {allData[0]?.Section} | {`${weeklyreport ? allData[0]?.week : allData[0]?.month}`}</p>
// // //             <p className="text-sm text-gray-600">
// // //               <span className="font-medium">Period:</span> {formatDate(startDate)} to {formatDate(endDate)}
// // //             </p>
// // //             <p className="text-sm text-gray-600">
// // //               <span className="font-medium">Report Generated on:</span> {reportDate}
// // //             </p>
// // //           </div>
// // //         </div>

// // //         {/* Summary Statistics */}
// // //         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 print:hidden">
// // //           <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
// // //             <div className="text-2xl font-bold text-blue-600">{allData.length}</div>
// // //             <div className="text-sm text-blue-800 font-medium">Total Students</div>
// // //           </div>
// // //           <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
// // //             <div className="text-2xl font-bold text-green-600">{allData[0]?.days.length || 0}</div>
// // //             <div className="text-sm text-green-800 font-medium">Total Days</div>
// // //           </div>
// // //           <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
// // //             <div className="text-2xl font-bold text-purple-600">
// // //               {Math.round(
// // //                 (allData.reduce(
// // //                   (acc: number, student: any) =>
// // //                     acc + student.days.filter((day: any) => day.status === "Present").length,
// // //                   0,
// // //                 ) /
// // //                   (allData.length * (allData[0]?.days.length || 1))) *
// // //                   100,
// // //               )}
// // //               %
// // //             </div>
// // //             <div className="text-sm text-purple-800 font-medium">Average Attendance</div>
// // //           </div>
// // //           <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
// // //             <div className="text-2xl font-bold text-orange-600">
// // //               {
// // //                 allData.filter((student: any) => {
// // //                   const presentDays = student.days.filter((day: any) => day.status === "Present").length
// // //                   const percentage = (presentDays / student.days.length) * 100
// // //                   return percentage < 75
// // //                 }).length
// // //               }
// // //             </div>
// // //             <div className="text-sm text-orange-800 font-medium">Below 75%</div>
// // //           </div>
// // //         </div>

// // //         {/* Attendance Table */}
// // //         <div className="overflow-x-auto mb-8">
// // //           <table className="w-full border-collapse border border-gray-300">
// // //             <thead>
// // //               <tr className="bg-gray-100">
// // //                 <th className="border border-gray-300 px-4 py-3 text-left font-semibold">S.No.</th>
// // //                 <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Roll No.</th>
// // //                 <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Student Name</th>

// // //                 {allData[0]?.days.map((day: any) => (
// // //                   <th key={day.date} className="border border-gray-300 px-3 py-3 text-center font-semibold">
// // //                     <div className="font-medium">{day?.dayname.substring(0, 3)}</div>
// // //                     <div className="text-xs text-gray-600 font-normal">
// // //                       {new Date(day?.date).getDate()}/{new Date(day?.date).getMonth() + 1}
// // //                     </div>
// // //                   </th>
// // //                 ))}

// // //                 <th className="border border-gray-300 px-4 py-3 text-center font-semibold">Present/Total</th>
// // //                 <th className="border border-gray-300 px-4 py-3 text-center font-semibold">Percentage</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {allData?.map((student: any, index: number) => {
// // //                 const presentDays = student.days.filter((day: any) => day.status === "Present").length
// // //                 const totalDays = student.days.length
// // //                 const percentage = Math.round((presentDays / totalDays) * 100)

// // //                 return (
// // //                   <tr key={student.RollNo} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
// // //                     <td className="border border-gray-300 px-4 py-3 text-center font-medium">{index + 1}</td>
// // //                     <td className="border border-gray-300 px-4 py-3 font-medium">{student.RollNo}</td>
// // //                     <td className="border border-gray-300 px-4 py-3">{student.studentName}</td>

// // //                     {student.days.map((day: any) => (
// // //                       <td key={day.date} className="border border-gray-300 px-3 py-3 text-center">
// // //                         {day.status === "Present" ? (
// // //                           <span className="inline-block px-2 py-1 text-xs font-bold bg-green-100 text-green-700 rounded">
// // //                             P
// // //                           </span>
// // //                         ) : day.status === "Late" ? (
// // //                           <span className="inline-block px-2 py-1 text-xs font-bold bg-orange-100 text-orange-700 rounded">
// // //                             L
// // //                           </span>
// // //                         ) : (
// // //                           <span className="inline-block px-2 py-1 text-xs font-bold bg-red-100 text-red-700 rounded">
// // //                             A
// // //                           </span>
// // //                         )}
// // //                       </td>
// // //                     ))}

// // //                     <td className="border border-gray-300 px-4 py-3 text-center font-medium">
// // //                       {presentDays} / {totalDays}
// // //                     </td>
// // //                     <td className="border border-gray-300 px-4 py-3 text-center">
// // //                       <span
// // //                         className={`font-bold ${
// // //                           percentage >= 90 ? "text-green-600" : percentage >= 75 ? "text-orange-600" : "text-red-600"
// // //                         }`}
// // //                       >
// // //                         {percentage}%
// // //                       </span>
// // //                     </td>
// // //                   </tr>
// // //                 )
// // //               })}
// // //             </tbody>
// // //           </table>
// // //         </div>

// // //         {/* Legend */}
// // //         <div className="flex gap-8 justify-center mb-8 text-sm">
// // //           <div className="flex items-center gap-2">
// // //             <span className="inline-block px-2 py-1 text-xs font-bold bg-green-100 text-green-700 rounded">P</span>
// // //             <span className="font-medium">Present</span>
// // //           </div>
// // //           <div className="flex items-center gap-2">
// // //             <span className="inline-block px-2 py-1 text-xs font-bold bg-orange-100 text-orange-700 rounded">L</span>
// // //             <span className="font-medium">Late</span>
// // //           </div>
// // //           <div className="flex items-center gap-2">
// // //             <span className="inline-block px-2 py-1 text-xs font-bold bg-red-100 text-red-700 rounded">A</span>
// // //             <span className="font-medium">Absent</span>
// // //           </div>
// // //         </div>

// // //         {/* Attendance Criteria */}
// // //         <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
// // //           <h4 className="font-semibold text-yellow-800 mb-2">📊 Attendance Criteria:</h4>
// // //           <div className="text-sm text-yellow-700 grid grid-cols-1 md:grid-cols-3 gap-2">
// // //             <div className="flex items-center gap-2">
// // //               <span className="w-3 h-3 bg-green-500 rounded-full"></span>
// // //               <span>Excellent: 90% and above</span>
// // //             </div>
// // //             <div className="flex items-center gap-2">
// // //               <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
// // //               <span>Good: 75% - 89%</span>
// // //             </div>
// // //             <div className="flex items-center gap-2">
// // //               <span className="w-3 h-3 bg-red-500 rounded-full"></span>
// // //               <span>Below Average: Below 75%</span>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* Signature Section */}
// // //         <div className="flex justify-between mt-20 pt-8">
// // //           <div className="text-center">
// // //             <div className="border-t-2 border-gray-600 pt-3 w-48">
// // //               <div className="font-semibold text-gray-800">Class Teacher</div>
// // //               <div className="text-sm text-gray-600 mt-1">Signature & Date</div>
// // //             </div>
// // //           </div>
// // //           <div className="text-center">
// // //             <div className="border-t-2 border-gray-600 pt-3 w-48">
// // //               <div className="font-semibold text-gray-800">Principal</div>
// // //               <div className="text-sm text-gray-600 mt-1">Signature & Date</div>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* Footer */}
// // //         <div className="text-center text-xs text-gray-500 mt-16 pt-6 border-t border-gray-300">
// // //           <p className="mb-2 font-medium">📄 This is an official document of ABC Higher Secondary School.</p>
// // //           <p>
// // //             If found, please return to the school office. | Generated on {reportDate} | For queries: info@abcschool.edu
// // //           </p>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   )
// // // }

// // "use client"

// // import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin"
// // import { Button } from "@/components/ui/button"
// // import { Download, Printer } from "lucide-react"

// // export default function GenrateWeeklyReport({ weeklyreport, checkwiklyormonthlyreport, monthlywiseData }: any) {
// //   const { authAdmin } = useAuthAdmin()

// //   // Format date for report header
// //   const formatDate = (dateString: any) => {
// //     const date = new Date(dateString)
// //     return date.toLocaleDateString("en-US", {
// //       year: "numeric",
// //       month: "long",
// //       day: "numeric",
// //     })
// //   }

// //   const allData = checkwiklyormonthlyreport ? weeklyreport : monthlywiseData

// //   console.log("allData", allData)

// //   if (!allData || allData?.length === 0) {
// //     return (
// //       <div className="text-center text-gray-500 py-10">
// //         <p>No report data available.</p>
// //       </div>
// //     )
// //   }

// //   const startDate = allData[0]?.days[0]?.date
// //   const endDate = allData[0]?.days[allData[0]?.days.length - 1]?.date

// //   // Get current date for report generation
// //   const today = new Date()
// //   const reportDate = today.toLocaleDateString("en-US", {
// //     year: "numeric",
// //     month: "long",
// //     day: "numeric",
// //   })

// //   // Print function
// //   const handlePrint = () => {
// //     window.print()
// //   }

// //   // Download as PDF function
// //   const handleDownload = async () => {
// //     try {
// //       // Create a new window for printing
// //       const printWindow = window.open("", "_blank")
// //       if (!printWindow) return

// //       // Get the report content
// //       const reportContent = document.getElementById("report-content")
// //       if (!reportContent) return

// //       // Create the HTML for the print window
// //       const htmlContent = `
// //         <!DOCTYPE html>
// //         <html>
// //           <head>
// //             <title>Attendance Report - ${allData[0]?.Class} ${allData[0]?.Section}</title>
// //             <style>
// //               * {
// //                 margin: 0;
// //                 padding: 0;
// //                 box-sizing: border-box;
// //               }
// //               body {
// //                 font-family: Arial, sans-serif;
// //                 line-height: 1.4;
// //                 color: #333;
// //                 background: white;
// //               }
// //               .report-container {
// //                 max-width: 100%;
// //                 margin: 0 auto;
// //                 padding: 20px;
// //               }
// //               .school-name {
// //                 font-size: 24px;
// //                 font-weight: bold;
// //                 text-align: center;
// //                 margin-bottom: 10px;
// //               }
// //               .report-title {
// //                 text-align: center;
// //                 margin-bottom: 30px;
// //               }
// //               .report-title h2 {
// //                 font-size: 20px;
// //                 margin-bottom: 15px;
// //               }
// //               .report-info {
// //                 font-size: 14px;
// //                 margin-bottom: 5px;
// //               }
// //               table {
// //                 width: 100%;
// //                 border-collapse: collapse;
// //                 margin-bottom: 20px;
// //                 font-size: 12px;
// //               }
// //               th, td {
// //                 border: 1px solid #333;
// //                 padding: 8px;
// //                 text-align: center;
// //               }
// //               th {
// //                 background-color: #f5f5f5;
// //                 font-weight: bold;
// //               }
// //               .student-name {
// //                 text-align: left;
// //               }
// //               .present { background-color: #d4edda; color: #155724; }
// //               .late { background-color: #fff3cd; color: #856404; }
// //               .absent { background-color: #f8d7da; color: #721c24; }
// //               .legend {
// //                 display: flex;
// //                 justify-content: center;
// //                 gap: 30px;
// //                 margin: 20px 0;
// //                 font-size: 12px;
// //               }
// //               .legend-item {
// //                 display: flex;
// //                 align-items: center;
// //                 gap: 5px;
// //               }
// //               .legend-box {
// //                 width: 20px;
// //                 height: 15px;
// //                 border: 1px solid #333;
// //               }
// //               .criteria {
// //                 background-color: #fff3cd;
// //                 border: 1px solid #ffeaa7;
// //                 padding: 15px;
// //                 margin: 20px 0;
// //                 border-radius: 5px;
// //               }
// //               .criteria h4 {
// //                 margin-bottom: 10px;
// //                 font-size: 14px;
// //               }
// //               .criteria-grid {
// //                 display: grid;
// //                 grid-template-columns: repeat(3, 1fr);
// //                 gap: 10px;
// //                 font-size: 12px;
// //               }
// //               .signature-section {
// //                 display: flex;
// //                 justify-content: space-between;
// //                 margin-top: 50px;
// //                 padding-top: 20px;
// //               }
// //               .signature-box {
// //                 text-align: center;
// //                 width: 200px;
// //               }
// //               .signature-line {
// //                 border-top: 2px solid #333;
// //                 padding-top: 10px;
// //                 margin-top: 30px;
// //               }
// //               .footer {
// //                 text-align: center;
// //                 font-size: 10px;
// //                 color: #666;
// //                 margin-top: 40px;
// //                 padding-top: 20px;
// //                 border-top: 1px solid #ccc;
// //               }
// //               @media print {
// //                 body { margin: 0; }
// //                 .report-container { padding: 10px; }
// //               }
// //             </style>
// //           </head>
// //           <body>
// //             <div class="report-container">
// //               <div class="school-name">${authAdmin?.organizationName || "School Name"}</div>

// //               <div class="report-title">
// //                 <h2>Weekly Attendance Report</h2>
// //                 <div class="report-info"><strong>Class:</strong> ${allData[0]?.Class} - ${allData[0]?.Section} | ${weeklyreport ? allData[0]?.week : allData[0]?.month}</div>
// //                 <div class="report-info"><strong>Period:</strong> ${formatDate(startDate)} to ${formatDate(endDate)}</div>
// //                 <div class="report-info"><strong>Report Generated on:</strong> ${reportDate}</div>
// //               </div>

// //               <table>
// //                 <thead>
// //                   <tr>
// //                     <th>S.No.</th>
// //                     <th>Roll No.</th>
// //                     <th>Student Name</th>
// //                     ${allData[0]?.days
// //                       .map(
// //                         (day: any) => `
// //                       <th>
// //                         ${day?.dayname.substring(0, 3)}<br>
// //                         <small>${new Date(day?.date).getDate()}/${new Date(day?.date).getMonth() + 1}</small>
// //                       </th>
// //                     `,
// //                       )
// //                       .join("")}
// //                     <th>Present/Total</th>
// //                     <th>Percentage</th>
// //                   </tr>
// //                 </thead>
// //                 <tbody>
// //                   ${allData
// //                     ?.map((student: any, index: number) => {
// //                       const presentDays = student.days.filter((day: any) => day.status === "Present").length
// //                       const totalDays = student.days.length
// //                       const percentage = Math.round((presentDays / totalDays) * 100)

// //                       return `
// //                       <tr>
// //                         <td>${index + 1}</td>
// //                         <td>${student.RollNo}</td>
// //                         <td class="student-name">${student.studentName}</td>
// //                         ${student.days
// //                           .map(
// //                             (day: any) => `
// //                           <td class="${day.status === "Present" ? "present" : day.status === "Late" ? "late" : "absent"}">
// //                             ${day.status === "Present" ? "P" : day.status === "Late" ? "L" : "A"}
// //                           </td>
// //                         `,
// //                           )
// //                           .join("")}
// //                         <td>${presentDays} / ${totalDays}</td>
// //                         <td style="color: ${percentage >= 90 ? "#28a745" : percentage >= 75 ? "#fd7e14" : "#dc3545"}">
// //                           <strong>${percentage}%</strong>
// //                         </td>
// //                       </tr>
// //                     `
// //                     })
// //                     .join("")}
// //                 </tbody>
// //               </table>

// //               <div class="legend">
// //                 <div class="legend-item">
// //                   <div class="legend-box present"></div>
// //                   <span>Present (P)</span>
// //                 </div>
// //                 <div class="legend-item">
// //                   <div class="legend-box late"></div>
// //                   <span>Late (L)</span>
// //                 </div>
// //                 <div class="legend-item">
// //                   <div class="legend-box absent"></div>
// //                   <span>Absent (A)</span>
// //                 </div>
// //               </div>

// //               <div class="criteria">
// //                 <h4>📊 Attendance Criteria:</h4>
// //                 <div class="criteria-grid">
// //                   <div>🟢 Excellent: 90% and above</div>
// //                   <div>🟡 Good: 75% - 89%</div>
// //                   <div>🔴 Below Average: Below 75%</div>
// //                 </div>
// //               </div>

// //               <div class="signature-section">
// //                 <div class="signature-box">
// //                   <div class="signature-line">
// //                     <strong>Class Teacher</strong><br>
// //                     <small>Signature & Date</small>
// //                   </div>
// //                 </div>
// //                 <div class="signature-box">
// //                   <div class="signature-line">
// //                     <strong>Principal</strong><br>
// //                     <small>Signature & Date</small>
// //                   </div>
// //                 </div>
// //               </div>

// //               <div class="footer">
// //                 <p><strong>📄 This is an official document of ${authAdmin?.organizationName || "School"}.</strong></p>
// //                 <p>If found, please return to the school office. | Generated on ${reportDate}</p>
// //               </div>
// //             </div>
// //           </body>
// //         </html>
// //       `

// //       printWindow.document.write(htmlContent)
// //       printWindow.document.close()

// //       // Wait for content to load then print
// //       printWindow.onload = () => {
// //         printWindow.print()
// //         printWindow.close()
// //       }
// //     } catch (error) {
// //       console.error("Error generating PDF:", error)
// //       alert("Error generating PDF. Please try again.")
// //     }
// //   }

// //   return (
// //     <div className="w-full">
// //       {/* Action Buttons */}
// //       <div className="flex gap-4 mb-6 print:hidden">
// //         <Button onClick={handleDownload} className="flex items-center gap-2">
// //           <Printer className="w-4 h-4" />
// //           Print Report
// //         </Button>
// //         {/* <Button onClick={handleDownload} variant="outline" className="flex items-center gap-2">
// //           <Download className="w-4 h-4" />
// //           Download PDF
// //         </Button> */}
// //       </div>

// //       {/* Report Content */}
// //       <div id="report-content" className="mx-auto max-w-6xl w-full p-8 bg-white print:p-4 print:max-w-none">
// //         {/* School Header */}
// //         <div className="text-center mb-8">
// //           <h2 className="text-2xl font-bold text-gray-800 mb-3">
// //             <div className="school-name text-3xl font-bold text-gray-800 mb-3">{authAdmin?.organizationName}</div>
// //           </h2>
// //           <div className="space-y-2">
// //             <p className="text-lg font-semibold text-gray-700">
// //               {allData[0]?.Class} - {allData[0]?.Section} | {`${weeklyreport ? allData[0]?.week : allData[0]?.month}`}
// //             </p>
// //             <p className="text-sm text-gray-600">
// //               <span className="font-medium">Period:</span> {formatDate(startDate)} to {formatDate(endDate)}
// //             </p>
// //             <p className="text-sm text-gray-600">
// //               <span className="font-medium">Report Generated on:</span> {reportDate}
// //             </p>
// //           </div>
// //         </div>

// //         {/* Summary Statistics */}
// //         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 print:hidden">
// //           <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
// //             <div className="text-2xl font-bold text-blue-600">{allData.length}</div>
// //             <div className="text-sm text-blue-800 font-medium">Total Students</div>
// //           </div>
// //           <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
// //             <div className="text-2xl font-bold text-green-600">{allData[0]?.days.length || 0}</div>
// //             <div className="text-sm text-green-800 font-medium">Total Days</div>
// //           </div>
// //           <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
// //             <div className="text-2xl font-bold text-purple-600">
// //               {Math.round(
// //                 (allData.reduce(
// //                   (acc: number, student: any) =>
// //                     acc + student.days.filter((day: any) => day.status === "Present").length,
// //                   0,
// //                 ) /
// //                   (allData.length * (allData[0]?.days.length || 1))) *
// //                   100,
// //               )}
// //               %
// //             </div>
// //             <div className="text-sm text-purple-800 font-medium">Average Attendance</div>
// //           </div>
// //           <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
// //             <div className="text-2xl font-bold text-orange-600">
// //               {
// //                 allData.filter((student: any) => {
// //                   const presentDays = student.days.filter((day: any) => day.status === "Present").length
// //                   const percentage = (presentDays / student.days.length) * 100
// //                   return percentage < 75
// //                 }).length
// //               }
// //             </div>
// //             <div className="text-sm text-orange-800 font-medium">Below 75%</div>
// //           </div>
// //         </div>

// //         {/* Attendance Table */}
// //         <div className="overflow-x-auto mb-8">
// //           <table className="w-full border-collapse border border-gray-300 print:text-xs">
// //             <thead>
// //               <tr className="bg-gray-100">
// //                 <th className="border border-gray-300 px-4 py-3 text-left font-semibold print:px-2 print:py-2">
// //                   S.No.
// //                 </th>
// //                 <th className="border border-gray-300 px-4 py-3 text-left font-semibold print:px-2 print:py-2">
// //                   Roll No.
// //                 </th>
// //                 <th className="border border-gray-300 px-4 py-3 text-left font-semibold print:px-2 print:py-2">
// //                   Student Name
// //                 </th>

// //                 {allData[0]?.days.map((day: any) => (
// //                   <th
// //                     key={day.date}
// //                     className="border border-gray-300 px-3 py-3 text-center font-semibold print:px-1 print:py-2"
// //                   >
// //                     <div className="font-medium">{day?.dayname.substring(0, 3)}</div>
// //                     <div className="text-xs text-gray-600 font-normal">
// //                       {new Date(day?.date).getDate()}/{new Date(day?.date).getMonth() + 1}
// //                     </div>
// //                   </th>
// //                 ))}

// //                 <th className="border border-gray-300 px-4 py-3 text-center font-semibold print:px-2 print:py-2">
// //                   Present/Total
// //                 </th>
// //                 <th className="border border-gray-300 px-4 py-3 text-center font-semibold print:px-2 print:py-2">
// //                   Percentage
// //                 </th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {allData?.map((student: any, index: number) => {
// //                 const presentDays = student.days.filter((day: any) => day.status === "Present").length
// //                 const totalDays = student.days.length
// //                 const percentage = Math.round((presentDays / totalDays) * 100)

// //                 return (
// //                   <tr key={student.RollNo} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
// //                     <td className="border border-gray-300 px-4 py-3 text-center font-medium print:px-2 print:py-2">
// //                       {index + 1}
// //                     </td>
// //                     <td className="border border-gray-300 px-4 py-3 font-medium print:px-2 print:py-2">
// //                       {student.RollNo}
// //                     </td>
// //                     <td className="border border-gray-300 px-4 py-3 print:px-2 print:py-2">{student.studentName}</td>

// //                     {student.days.map((day: any) => (
// //                       <td key={day.date} className="border border-gray-300 px-3 py-3 text-center print:px-1 print:py-2">
// //                         {day.status === "Present" ? (
// //                           <span className="inline-block px-2 py-1 text-xs font-bold bg-green-100 text-green-700 rounded print:px-1 print:py-0">
// //                             P
// //                           </span>
// //                         ) : day.status === "Late" ? (
// //                           <span className="inline-block px-2 py-1 text-xs font-bold bg-orange-100 text-orange-700 rounded print:px-1 print:py-0">
// //                             L
// //                           </span>
// //                         ) : (
// //                           <span className="inline-block px-2 py-1 text-xs font-bold bg-red-100 text-red-700 rounded print:px-1 print:py-0">
// //                             A
// //                           </span>
// //                         )}
// //                       </td>
// //                     ))}

// //                     <td className="border border-gray-300 px-4 py-3 text-center font-medium print:px-2 print:py-2">
// //                       {presentDays} / {totalDays}
// //                     </td>
// //                     <td className="border border-gray-300 px-4 py-3 text-center print:px-2 print:py-2">
// //                       <span
// //                         className={`font-bold ${
// //                           percentage >= 90 ? "text-green-600" : percentage >= 75 ? "text-orange-600" : "text-red-600"
// //                         }`}
// //                       >
// //                         {percentage}%
// //                       </span>
// //                     </td>
// //                   </tr>
// //                 )
// //               })}
// //             </tbody>
// //           </table>
// //         </div>

// //         {/* Legend */}
// //         <div className="flex gap-8 justify-center mb-8 text-sm print:gap-4">
// //           <div className="flex items-center gap-2">
// //             <span className="inline-block px-2 py-1 text-xs font-bold bg-green-100 text-green-700 rounded">P</span>
// //             <span className="font-medium">Present</span>
// //           </div>
// //           <div className="flex items-center gap-2">
// //             <span className="inline-block px-2 py-1 text-xs font-bold bg-orange-100 text-orange-700 rounded">L</span>
// //             <span className="font-medium">Late</span>
// //           </div>
// //           <div className="flex items-center gap-2">
// //             <span className="inline-block px-2 py-1 text-xs font-bold bg-red-100 text-red-700 rounded">A</span>
// //             <span className="font-medium">Absent</span>
// //           </div>
// //         </div>

// //         {/* Attendance Criteria */}
// //         <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8 print:bg-gray-100 print:border-gray-300">
// //           <h4 className="font-semibold text-yellow-800 mb-2 print:text-gray-800">📊 Attendance Criteria:</h4>
// //           <div className="text-sm text-yellow-700 grid grid-cols-1 md:grid-cols-3 gap-2 print:text-gray-700 print:grid-cols-3">
// //             <div className="flex items-center gap-2">
// //               <span className="w-3 h-3 bg-green-500 rounded-full"></span>
// //               <span>Excellent: 90% and above</span>
// //             </div>
// //             <div className="flex items-center gap-2">
// //               <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
// //               <span>Good: 75% - 89%</span>
// //             </div>
// //             <div className="flex items-center gap-2">
// //               <span className="w-3 h-3 bg-red-500 rounded-full"></span>
// //               <span>Below Average: Below 75%</span>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Signature Section */}
// //         <div className="flex justify-between mt-20 pt-8 print:mt-10 print:pt-4">
// //           <div className="text-center">
// //             <div className="border-t-2 border-gray-600 pt-3 w-48 print:w-32">
// //               <div className="font-semibold text-gray-800">Class Teacher</div>
// //               <div className="text-sm text-gray-600 mt-1">Signature & Date</div>
// //             </div>
// //           </div>
// //           <div className="text-center">
// //             <div className="border-t-2 border-gray-600 pt-3 w-48 print:w-32">
// //               <div className="font-semibold text-gray-800">Principal</div>
// //               <div className="text-sm text-gray-600 mt-1">Signature & Date</div>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Footer */}
// //         <div className="text-center text-xs text-gray-500 mt-16 pt-6 border-t border-gray-300 print:mt-8 print:pt-4">
// //           <p className="mb-2 font-medium">📄 This is an official document of {authAdmin?.organizationName}.</p>
// //           <p>
// //             If found, please return to the school office. | Generated on {reportDate} | For queries: info@school.edu
// //           </p>
// //         </div>
// //       </div>

// //       {/* Print Styles */}
// //       <style jsx>{`
// //         @media print {
// //           @page {
// //             margin: 0.5in;
// //             size: A4;
// //           }

// //           body {
// //             -webkit-print-color-adjust: exact;
// //             color-adjust: exact;
// //           }

// //           .print\\:hidden {
// //             display: none !important;
// //           }

// //           .print\\:p-4 {
// //             padding: 1rem !important;
// //           }

// //           .print\\:max-w-none {
// //             max-width: none !important;
// //           }

// //           .print\\:text-xs {
// //             font-size: 0.75rem !important;
// //           }

// //           .print\\:px-2 {
// //             padding-left: 0.5rem !important;
// //             padding-right: 0.5rem !important;
// //           }

// //           .print\\:py-2 {
// //             padding-top: 0.5rem !important;
// //             padding-bottom: 0.5rem !important;
// //           }

// //           .print\\:px-1 {
// //             padding-left: 0.25rem !important;
// //             padding-right: 0.25rem !important;
// //           }

// //           .print\\:py-0 {
// //             padding-top: 0 !important;
// //             padding-bottom: 0 !important;
// //           }

// //           .print\\:gap-4 {
// //             gap: 1rem !important;
// //           }

// //           .print\\:grid-cols-3 {
// //             grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
// //           }

// //           .print\\:mt-10 {
// //             margin-top: 2.5rem !important;
// //           }

// //           .print\\:pt-4 {
// //             padding-top: 1rem !important;
// //           }

// //           .print\\:w-32 {
// //             width: 8rem !important;
// //           }

// //           .print\\:mt-8 {
// //             margin-top: 2rem !important;
// //           }

// //           .print\\:bg-gray-100 {
// //             background-color: #f3f4f6 !important;
// //           }

// //           .print\\:border-gray-300 {
// //             border-color: #d1d5db !important;
// //           }

// //           .print\\:text-gray-800 {
// //             color: #1f2937 !important;
// //           }

// //           .print\\:text-gray-700 {
// //             color: #374151 !important;
// //           }
// //         }
// //       `}</style>
// //     </div>
// //   )
// // }

// "use client"

// import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin"
// import { Button } from "@/components/ui/button"
// import { Download, Printer } from "lucide-react"

// export default function GenrateWeeklyReport({ weeklyreport, checkwiklyormonthlyreport, monthlywiseData }: any) {
//   const { authAdmin } = useAuthAdmin()

//   // Format date for report header
//   const formatDate = (dateString: any) => {
//     const date = new Date(dateString)
//     return date.toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//     })
//   }

//   const allData = checkwiklyormonthlyreport ? weeklyreport : monthlywiseData

//   console.log("allData", allData)
//   console.log("checkwiklyormonthlyreport", checkwiklyormonthlyreport)
//   console.log("weeklyreport", weeklyreport)
//   console.log("monthlywiseData", monthlywiseData)

//   if (!allData || allData?.length === 0) {
//     return (
//       <div className="text-center text-gray-500 py-10">
//         <p>No report data available.</p>
//       </div>
//     )
//   }

//   // Handle different data structures for weekly vs monthly
//   let startDate, endDate, reportTitle, reportPeriod

//   if (checkwiklyormonthlyreport) {
//     // Weekly report
//     startDate = allData[0]?.days[0]?.date
//     endDate = allData[0]?.days[allData[0]?.days.length - 1]?.date
//     reportTitle = "Weekly Attendance Report"
//     reportPeriod = allData[0]?.week
//   } else {
//     // Monthly report
//     if (allData && allData.length > 0) {
//       // For monthly data, check if it has a different structure
//       if (allData[0]?.days && allData[0]?.days.length > 0) {
//         startDate = allData[0]?.days[0]?.date
//         endDate = allData[0]?.days[allData[0]?.days.length - 1]?.date
//       } else if (allData[0]?.monthData) {
//         // Alternative structure for monthly data
//         startDate = allData[0]?.monthData[0]?.date
//         endDate = allData[0]?.monthData[allData[0]?.monthData.length - 1]?.date
//       }
//     }
//     reportTitle = "Monthly Attendance Report"
//     reportPeriod = allData[0]?.month
//   }

//   // Get current date for report generation
//   const today = new Date()
//   const reportDate = today.toLocaleDateString("en-US", {
//     year: "numeric",
//     month: "long",
//     day: "numeric",
//   })

//   // Print function
//   const handlePrint = () => {
//     window.print()
//   }

//   // Download as PDF function
//   const handleDownload = async () => {
//     try {
//       // Create a new window for printing
//       const printWindow = window.open("", "_blank")
//       if (!printWindow) return

//       // Get the report content
//       const reportContent = document.getElementById("report-content")
//       if (!reportContent) return

//       // Create the HTML for the print window
//       const htmlContent = `
//         <!DOCTYPE html>
//         <html>
//           <head>
//             <title>Attendance Report - ${allData[0]?.Class} ${allData[0]?.Section}</title>
//             <style>
//               * {
//                 margin: 0;
//                 padding: 0;
//                 box-sizing: border-box;
//               }
//               body {
//                 font-family: Arial, sans-serif;
//                 line-height: 1.4;
//                 color: #333;
//                 background: white;
//               }
//               .report-container {
//                 width:100%
//                 margin: 0 auto;
//                 padding: 10px;
//               }
//               .school-name {
//                 font-size: 24px;
//                 font-weight: bold;
//                 text-align: center;
//                 margin-bottom: 10px;
//               }
//               .report-title {
//                 text-align: center;
//                 margin-bottom: 30px;
//               }
//               .report-title h2 {
//                 font-size: 20px;
//                 margin-bottom: 15px;
//               }
//               .report-info {
//                 font-size: 14px;
//                 margin-bottom: 5px;
//               }
//               table {
//                 width: 100%;
//                 border-collapse: collapse;
//                 margin-bottom: 20px;
//                 font-size: 12px;
//               }
//               th, td {
//                 border: 1px solid #333;
//                 padding: 8px;
//                 text-align: center;
//               }
//               th {
//                 background-color: #f5f5f5;
//                 font-weight: bold;
//               }
//               .student-name {
//                 text-align: left;
//               }
//               .present { background-color: #d4edda; color: #155724; }
//               .late { background-color: #fff3cd; color: #856404; }
//               .absent { background-color: #f8d7da; color: #721c24; }
//               .legend {
//                 display: flex;
//                 justify-content: center;
//                 gap: 30px;
//                 margin: 20px 0;
//                 font-size: 12px;
//               }
//               .legend-item {
//                 display: flex;
//                 align-items: center;
//                 gap: 5px;
//               }
//               .legend-box {
//                 width: 20px;
//                 height: 15px;
//                 border: 1px solid #333;
//               }
//               .criteria {
//                 background-color: #fff3cd;
//                 border: 1px solid #ffeaa7;
//                 padding: 15px;
//                 margin: 20px 0;
//                 border-radius: 5px;
//               }
//               .criteria h4 {
//                 margin-bottom: 10px;
//                 font-size: 14px;
//               }
//               .criteria-grid {
//                 display: grid;
//                 grid-template-columns: repeat(3, 1fr);
//                 gap: 10px;
//                 font-size: 12px;
//               }
//               .signature-section {
//                 display: flex;
//                 justify-content: space-between;
//                 margin-top: 50px;
//                 padding-top: 20px;
//               }
//               .signature-box {
//                 text-align: center;
//                 width: 200px;
//               }
//               .signature-line {
//                 border-top: 2px solid #333;
//                 padding-top: 10px;
//                 margin-top: 30px;
//               }
//               .footer {
//                 text-align: center;
//                 font-size: 10px;
//                 color: #666;
//                 margin-top: 40px;
//                 padding-top: 20px;
//                 border-top: 1px solid #ccc;
//               }
//               @media print {
//                 body { margin: 0; }
//                 .report-container { padding: 10px; }
//               }
//             </style>
//           </head>
//           <body>
//             <div class="report-container">
//               <div class="school-name">${authAdmin?.organizationName || "School Name"}</div>

//               <div class="report-title">
//                 <h2>${reportTitle}</h2>
//                 <div class="report-info"><strong>Class:</strong> ${allData[0]?.Class} - ${allData[0]?.Section} | ${reportPeriod}</div>
//                 <div class="report-info"><strong>Period:</strong> ${formatDate(startDate)} to ${formatDate(endDate)}</div>
//                 <div class="report-info"><strong>Report Generated on:</strong> ${reportDate}</div>
//               </div>

//               <table>
//                 <thead>
//                   <tr>
//                     <th>S.No.</th>
//                     <th>Roll No.</th>
//                     <th>Student Name</th>
//                     ${(allData[0]?.days || allData[0]?.monthData || [])
//                       .map(
//                         (day: any) => `
//                       <th>
//                         ${day?.dayname?.substring(0, 3) || new Date(day?.date).toLocaleDateString("en-US", { weekday: "short" })}<br>
//                         <small>${new Date(day?.date).getDate()}/${new Date(day?.date).getMonth() + 1}</small>
//                       </th>
//                     `,
//                       )
//                       .join("")}
//                     <th>Present/Total</th>
//                     <th>Percentage</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   ${allData
//                     ?.map((student: any, index: number) => {
//                       const presentDays =
//                         student.days?.filter((day: any) => day.status === "Present").length ||
//                         student.monthData?.filter((day: any) => day.status === "Present").length
//                       const totalDays = student.days?.length || student.monthData?.length
//                       const percentage = Math.round((presentDays / totalDays) * 100)

//                       return `
//                       <tr>
//                         <td>${index + 1}</td>
//                         <td>${student.RollNo}</td>
//                         <td class="student-name">${student.studentName}</td>
//                         ${
//                           student.days
//                             ?.map(
//                               (day: any) => `
//                           <td class="${day.status === "Present" ? "present" : day.status === "Late" ? "late" : "absent"}">
//                             ${day.status === "Present" ? "P" : day.status === "Late" ? "L" : "A"}
//                           </td>
//                         `,
//                             )
//                             .join("") ||
//                           student.monthData
//                             ?.map(
//                               (day: any) => `
//                           <td class="${day.status === "Present" ? "present" : day.status === "Late" ? "late" : "absent"}">
//                             ${day.status === "Present" ? "P" : day.status === "Late" ? "L" : "A"}
//                           </td>
//                         `,
//                             )
//                             .join("")
//                         }
//                         <td>${presentDays} / ${totalDays}</td>
//                         <td style="color: ${percentage >= 90 ? "#28a745" : percentage >= 75 ? "#fd7e14" : "#dc3545"}">
//                           <strong>${percentage}%</strong>
//                         </td>
//                       </tr>
//                     `
//                     })
//                     .join("")}
//                 </tbody>
//               </table>

//               <div class="legend">
//                 <div class="legend-item">
//                   <div class="legend-box present"></div>
//                   <span>Present (P)</span>
//                 </div>
//                 <div class="legend-item">
//                   <div class="legend-box late"></div>
//                   <span>Late (L)</span>
//                 </div>
//                 <div class="legend-item">
//                   <div class="legend-box absent"></div>
//                   <span>Absent (A)</span>
//                 </div>
//               </div>

//               <div class="criteria">
//                 <h4>📊 Attendance Criteria:</h4>
//                 <div class="criteria-grid">
//                   <div>🟢 Excellent: 90% and above</div>
//                   <div>🟡 Good: 75% - 89%</div>
//                   <div>🔴 Below Average: Below 75%</div>
//                 </div>
//               </div>

//               <div class="signature-section">
//                 <div class="signature-box">
//                   <div class="signature-line">
//                     <strong>Class Teacher</strong><br>
//                     <small>Signature & Date</small>
//                   </div>
//                 </div>
//                 <div class="signature-box">
//                   <div class="signature-line">
//                     <strong>Principal</strong><br>
//                     <small>Signature & Date</small>
//                   </div>
//                 </div>
//               </div>

//               <div class="footer">
//                 <p><strong>📄 This is an official document of ${authAdmin?.organizationName || "School"}.</strong></p>
//                 <p>If found, please return to the school office. | Generated on ${reportDate}</p>
//               </div>
//             </div>
//           </body>
//         </html>
//       `

//       printWindow.document.write(htmlContent)
//       printWindow.document.close()

//       // Wait for content to load then print
//       printWindow.onload = () => {
//         printWindow.print()
//         printWindow.close()
//       }
//     } catch (error) {
//       console.error("Error generating PDF:", error)
//       alert("Error generating PDF. Please try again.")
//     }
//   }

//   return (
//     <div className="w-full">
//       {/* Action Buttons */}
//       <div className="flex gap-4 mb-6 print:hidden">
//         <Button onClick={handleDownload} className="flex items-center gap-2">
//           <Printer className="w-4 h-4" />
//           Print Report
//         </Button>
//         {/* <Button onClick={handleDownload} variant="outline" className="flex items-center gap-2">
//           <Download className="w-4 h-4" />
//           Download PDF
//         </Button> */}
//       </div>

//       {/* Report Content */}
//       <div id="report-content" className="mx-auto max-w-6xl w-full p-8 bg-white print:p-4 print:max-w-none">
//         {/* School Header */}
//         <div className="text-center mb-8">
//           <h2 className="text-2xl font-bold text-gray-800 mb-3">
//             <div className="school-name text-3xl font-bold text-gray-800 mb-3">{authAdmin?.organizationName}</div>
//           </h2>
//           <div className="space-y-2">
//             <p className="text-lg font-semibold text-gray-700">
//               {allData[0]?.Class} - {allData[0]?.Section} | {reportPeriod}
//             </p>
//             <p className="text-sm text-gray-600">
//               <span className="font-medium">Period:</span> {formatDate(startDate)} to {formatDate(endDate)}
//             </p>
//             <p className="text-sm text-gray-600">
//               <span className="font-medium">Report Generated on:</span> {reportDate}
//             </p>
//           </div>
//         </div>

//         {/* Summary Statistics */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 print:hidden">
//           <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
//             <div className="text-2xl font-bold text-blue-600">{allData.length}</div>
//             <div className="text-sm text-blue-800 font-medium">Total Students</div>
//           </div>
//           <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
//             <div className="text-2xl font-bold text-green-600">
//               {allData[0]?.days?.length || allData[0]?.monthData?.length || 0}
//             </div>
//             <div className="text-sm text-green-800 font-medium">Total Days</div>
//           </div>
//           <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
//             <div className="text-2xl font-bold text-purple-600">
//               {Math.round(
//                 (allData.reduce(
//                   (acc: number, student: any) =>
//                     acc +
//                     (student.days?.filter((day: any) => day.status === "Present").length ||
//                       student.monthData?.filter((day: any) => day.status === "Present").length),
//                   0,
//                 ) /
//                   (allData.length * (allData[0]?.days?.length || allData[0]?.monthData?.length || 1))) *
//                   100,
//               )}
//               %
//             </div>
//             <div className="text-sm text-purple-800 font-medium">Average Attendance</div>
//           </div>
//           <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
//             <div className="text-2xl font-bold text-orange-600">
//               {
//                 allData.filter((student: any) => {
//                   const presentDays =
//                     student.days?.filter((day: any) => day.status === "Present").length ||
//                     student.monthData?.filter((day: any) => day.status === "Present").length
//                   const totalDays = student.days?.length || student.monthData?.length
//                   const percentage = (presentDays / totalDays) * 100
//                   return percentage < 75
//                 }).length
//               }
//             </div>
//             <div className="text-sm text-orange-800 font-medium">Below 75%</div>
//           </div>
//         </div>

//         {/* Attendance Table */}
//         <div className="overflow-x-auto mb-8">
//           <table className="w-full border-collapse border border-gray-300 print:text-xs">
//             <thead>
//               <tr className="bg-gray-100">
//                 <th className="border border-gray-300 px-4 py-3 text-left font-semibold print:px-2 print:py-2">
//                   S.No.
//                 </th>
//                 <th className="border border-gray-300 px-4 py-3 text-left font-semibold print:px-2 print:py-2">
//                   Roll No.
//                 </th>
//                 <th className="border border-gray-300 px-4 py-3 text-left font-semibold print:px-2 print:py-2">
//                   Student Name
//                 </th>

//                 {(allData[0]?.days || allData[0]?.monthData || []).map((day: any) => (
//                   <th
//                     key={day.date}
//                     className="border border-gray-300 px-3 py-3 text-center font-semibold print:px-1 print:py-2"
//                   >
//                     <div className="font-medium">
//                       {day?.dayname?.substring(0, 3) ||
//                         new Date(day?.date).toLocaleDateString("en-US", { weekday: "short" })}
//                     </div>
//                     <div className="text-xs text-gray-600 font-normal">
//                       {new Date(day?.date).getDate()}/{new Date(day?.date).getMonth() + 1}
//                     </div>
//                   </th>
//                 ))}

//                 <th className="border border-gray-300 px-4 py-3 text-center font-semibold print:px-2 print:py-2">
//                   Present/Total
//                 </th>
//                 <th className="border border-gray-300 px-4 py-3 text-center font-semibold print:px-2 print:py-2">
//                   Percentage
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {allData?.map((student: any, index: number) => {
//                 const presentDays =
//                   student.days?.filter((day: any) => day.status === "Present").length ||
//                   student.monthData?.filter((day: any) => day.status === "Present").length
//                 const totalDays = student.days?.length || student.monthData?.length
//                 const percentage = Math.round((presentDays / totalDays) * 100)

//                 return (
//                   <tr key={student.RollNo} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
//                     <td className="border border-gray-300 px-4 py-3 text-center font-medium print:px-2 print:py-2">
//                       {index + 1}
//                     </td>
//                     <td className="border border-gray-300 px-4 py-3 font-medium print:px-2 print:py-2">
//                       {student.RollNo}
//                     </td>
//                     <td className="border border-gray-300 px-4 py-3 print:px-2 print:py-2">{student.studentName}</td>

//                     {student.days?.map((day: any) => (
//                       <td key={day.date} className="border border-gray-300 px-3 py-3 text-center print:px-1 print:py-2">
//                         {day.status === "Present" ? (
//                           <span className="inline-block px-2 py-1 text-xs font-bold bg-green-100 text-green-700 rounded print:px-1 print:py-0">
//                             P
//                           </span>
//                         ) : day.status === "Late" ? (
//                           <span className="inline-block px-2 py-1 text-xs font-bold bg-orange-100 text-orange-700 rounded print:px-1 print:py-0">
//                             L
//                           </span>
//                         ) : (
//                           <span className="inline-block px-2 py-1 text-xs font-bold bg-red-100 text-red-700 rounded print:px-1 print:py-0">
//                             A
//                           </span>
//                         )}
//                       </td>
//                     )) ||
//                       student.monthData?.map((day: any) => (
//                         <td
//                           key={day.date}
//                           className="border border-gray-300 px-3 py-3 text-center print:px-1 print:py-2"
//                         >
//                           {day.status === "Present" ? (
//                             <span className="inline-block px-2 py-1 text-xs font-bold bg-green-100 text-green-700 rounded print:px-1 print:py-0">
//                               P
//                             </span>
//                           ) : day.status === "Late" ? (
//                             <span className="inline-block px-2 py-1 text-xs font-bold bg-orange-100 text-orange-700 rounded print:px-1 print:py-0">
//                               L
//                             </span>
//                           ) : (
//                             <span className="inline-block px-2 py-1 text-xs font-bold bg-red-100 text-red-700 rounded print:px-1 print:py-0">
//                               A
//                             </span>
//                           )}
//                         </td>
//                       )) ||
//                       []}

//                     <td className="border border-gray-300 px-4 py-3 text-center font-medium print:px-2 print:py-2">
//                       {presentDays} / {totalDays}
//                     </td>
//                     <td className="border border-gray-300 px-4 py-3 text-center print:px-2 print:py-2">
//                       <span
//                         className={`font-bold ${
//                           percentage >= 90 ? "text-green-600" : percentage >= 75 ? "text-orange-600" : "text-red-600"
//                         }`}
//                       >
//                         {percentage}%
//                       </span>
//                     </td>
//                   </tr>
//                 )
//               })}
//             </tbody>
//           </table>
//         </div>

//         {/* Legend */}
//         <div className="flex gap-8 justify-center mb-8 text-sm print:gap-4">
//           <div className="flex items-center gap-2">
//             <span className="inline-block px-2 py-1 text-xs font-bold bg-green-100 text-green-700 rounded">P</span>
//             <span className="font-medium">Present</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <span className="inline-block px-2 py-1 text-xs font-bold bg-orange-100 text-orange-700 rounded">L</span>
//             <span className="font-medium">Late</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <span className="inline-block px-2 py-1 text-xs font-bold bg-red-100 text-red-700 rounded">A</span>
//             <span className="font-medium">Absent</span>
//           </div>
//         </div>

//         {/* Attendance Criteria */}
//         <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8 print:bg-gray-100 print:border-gray-300">
//           <h4 className="font-semibold text-yellow-800 mb-2 print:text-gray-800">📊 Attendance Criteria:</h4>
//           <div className="text-sm text-yellow-700 grid grid-cols-1 md:grid-cols-3 gap-2 print:text-gray-700 print:grid-cols-3">
//             <div className="flex items-center gap-2">
//               <span className="w-3 h-3 bg-green-500 rounded-full"></span>
//               <span>Excellent: 90% and above</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
//               <span>Good: 75% - 89%</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <span className="w-3 h-3 bg-red-500 rounded-full"></span>
//               <span>Below Average: Below 75%</span>
//             </div>
//           </div>
//         </div>

//         {/* Signature Section */}
//         <div className="flex justify-between mt-20 pt-8 print:mt-10 print:pt-4">
//           <div className="text-center">
//             <div className="border-t-2 border-gray-600 pt-3 w-48 print:w-32">
//               <div className="font-semibold text-gray-800">Class Teacher</div>
//               <div className="text-sm text-gray-600 mt-1">Signature & Date</div>
//             </div>
//           </div>
//           <div className="text-center">
//             <div className="border-t-2 border-gray-600 pt-3 w-48 print:w-32">
//               <div className="font-semibold text-gray-800">Principal</div>
//               <div className="text-sm text-gray-600 mt-1">Signature & Date</div>
//             </div>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="text-center text-xs text-gray-500 mt-16 pt-6 border-t border-gray-300 print:mt-8 print:pt-4">
//           <p className="mb-2 font-medium">📄 This is an official document of {authAdmin?.organizationName}.</p>
//           <p>
//             If found, please return to the school office. | Generated on {reportDate} | For queries: info@school.edu
//           </p>
//         </div>
//       </div>

//       {/* Print Styles */}
//       <style jsx>{`
//         @media print {
//           @page {
//             margin: 0.5in;
//             size: A4;
//           }

//           body {
//             -webkit-print-color-adjust: exact;
//             color-adjust: exact;
//           }

//           .print\\:hidden {
//             display: none !important;
//           }

//           .print\\:p-4 {
//             padding: 1rem !important;
//           }

//           .print\\:max-w-none {
//             max-width: none !important;
//           }

//           .print\\:text-xs {
//             font-size: 0.75rem !important;
//           }

//           .print\\:px-2 {
//             padding-left: 0.5rem !important;
//             padding-right: 0.5rem !important;
//           }

//           .print\\:py-2 {
//             padding-top: 0.5rem !important;
//             padding-bottom: 0.5rem !important;
//           }

//           .print\\:px-1 {
//             padding-left: 0.25rem !important;
//             padding-right: 0.25rem !important;
//           }

//           .print\\:py-0 {
//             padding-top: 0 !important;
//             padding-bottom: 0 !important;
//           }

//           .print\\:gap-4 {
//             gap: 1rem !important;
//           }

//           .print\\:grid-cols-3 {
//             grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
//           }

//           .print\\:mt-10 {
//             margin-top: 2.5rem !important;
//           }

//           .print\\:pt-4 {
//             padding-top: 1rem !important;
//           }

//           .print\\:w-32 {
//             width: 8rem !important;
//           }

//           .print\\:mt-8 {
//             margin-top: 2rem !important;
//           }

//           .print\\:bg-gray-100 {
//             background-color: #f3f4f6 !important;
//           }

//           .print\\:border-gray-300 {
//             border-color: #d1d5db !important;
//           }

//           .print\\:text-gray-800 {
//             color: #1f2937 !important;
//           }

//           .print\\:text-gray-700 {
//             color: #374151 !important;
//           }
//         }
//       `}</style>
//     </div>
//   )
// }

"use client";

import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";

export default function GenrateWeeklyReport({
  weeklyreport,
  checkwiklyormonthlyreport,
  monthlywiseData,
}: any) {
  const { authAdmin } = useAuthAdmin();

  // Format date for report header
  const formatDate = (dateString: any) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const allData = checkwiklyormonthlyreport ? weeklyreport : monthlywiseData;

  // Enhanced debugging
  console.log("=== DEBUG INFO ===");
  console.log("allData", allData);
  console.log("checkwiklyormonthlyreport", checkwiklyormonthlyreport);
  console.log("weeklyreport", weeklyreport);
  console.log("monthlywiseData", monthlywiseData);

  if (allData && allData.length > 0) {
    console.log("First student data:", allData[0]);
    console.log(
      "Days/MonthData length:",
      allData[0]?.days?.length || allData[0]?.monthData?.length,
    );
    console.log("All days:", allData[0]?.days || allData[0]?.monthData);
  }

  if (!allData || allData?.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10">
        <p>No report data available.</p>
      </div>
    );
  }

  // Handle different data structures for weekly vs monthly
  let startDate, endDate, reportTitle, reportPeriod, daysData;

  if (checkwiklyormonthlyreport) {
    // Weekly report
    daysData = allData[0]?.days || [];
    startDate = daysData[0]?.date;
    endDate = daysData[daysData.length - 1]?.date;
    reportTitle = "Weekly Attendance Report";
    reportPeriod = allData[0]?.week;
  } else {
    // Monthly report - check multiple possible data structures
    daysData =
      allData[0]?.days || allData[0]?.monthData || allData[0]?.attendance || [];

    if (daysData.length > 0) {
      startDate = daysData[0]?.date;
      endDate = daysData[daysData.length - 1]?.date;
    }
    reportTitle = "Monthly Attendance Report";
    reportPeriod = allData[0]?.month;
  }

  console.log("Days data:", daysData);
  console.log("Total days found:", daysData.length);

  // Get current date for report generation
  const today = new Date();
  const reportDate = today.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Print function - opens clean report in new window
  const handlePrint = () => {
    try {
      // Create a new window for printing
      const printWindow = window.open("", "_blank");
      if (!printWindow) return;

      // Create the HTML for the print window
      const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Attendance Report - ${allData[0]?.Class} ${allData[0]?.Section}</title>
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            body {
              font-family: Arial, sans-serif;
              line-height: 1.4;
              color: #333;
              background: white;
            }
            .report-container {
              width: 100%;
              margin: 0 auto;
              padding: 10px;
            }
            .school-name {
              font-size: 24px;
              font-weight: bold;
              text-align: center;
              margin-bottom: 10px;
            }
            .report-title {
              text-align: center;
              margin-bottom: 30px;
            }
            .report-title h2 {
              font-size: 20px;
              margin-bottom: 15px;
            }
            .report-info {
              font-size: 14px;
              margin-bottom: 5px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 20px;
              font-size: 10px;
            }
            th, td {
              border: 1px solid #333;
              padding: 4px;
              text-align: center;
            }
            th {
              background-color: #f5f5f5;
              font-weight: bold;
              font-size: 9px;
            }
            .student-name {
              text-align: left;
              max-width: 120px;
              font-size: 9px;
            }
            .present { background-color: #d4edda; color: #155724; }
            .late { background-color: #fff3cd; color: #856404; }
            .absent { background-color: #f8d7da; color: #721c24; }
            .legend {
              display: flex;
              justify-content: center;
              gap: 30px;
              margin: 20px 0;
              font-size: 12px;
            }
            .legend-item {
              display: flex;
              align-items: center;
              gap: 5px;
            }
            .legend-box {
              width: 20px;
              height: 15px;
              border: 1px solid #333;
            }
            .criteria {
              background-color: #fff3cd;
              border: 1px solid #ffeaa7;
              padding: 15px;
              margin: 20px 0;
              border-radius: 5px;
            }
            .criteria h4 {
              margin-bottom: 10px;
              font-size: 14px;
            }
            .criteria-grid {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 10px;
              font-size: 12px;
            }
            .signature-section {
              display: flex;
              justify-content: space-between;
              margin-top: 50px;
              padding-top: 20px;
            }
            .signature-box {
              text-align: center;
              width: 200px;
            }
            .signature-line {
              border-top: 2px solid #333;
              padding-top: 10px;
              margin-top: 30px;
            }
            .footer {
              text-align: center;
              font-size: 10px;
              color: #666;
              margin-top: 40px;
              padding-top: 20px;
              border-top: 1px solid #ccc;
            }
            @media print {
              body { margin: 0; }
              .report-container { padding: 5px; }
              table { font-size: 8px; }
              th { font-size: 7px; }
              .student-name { font-size: 7px; }
            }
          </style>
        </head>
        <body>
          <div class="report-container">
            <div class="school-name">${authAdmin?.organizationName || "School Name"}</div>
            
            <div class="report-title">
              <h2>${reportTitle}</h2>
              <div class="report-info"><strong>Class:</strong> ${allData[0]?.Class} - ${allData[0]?.Section} | ${reportPeriod}</div>
              <div class="report-info"><strong>Period:</strong> ${formatDate(startDate)} to ${formatDate(endDate)}</div>
              <div class="report-info"><strong>Report Generated on:</strong> ${reportDate}</div>
              <div class="report-info"><strong>Total Days:</strong> ${daysData.length}</div>
            </div>

            <table>
              <thead>
                <tr>
                  <th rowspan="2">S.No.</th>
                  <th rowspan="2">Roll No.</th>
                  <th rowspan="2">Student Name</th>
                  ${daysData
                    .map(
                      (day: any) => `
                    <th>
                      ${day?.dayname?.substring(0, 3) || new Date(day?.date).toLocaleDateString("en-US", { weekday: "short" })}<br>
                      <small>${new Date(day?.date).getDate()}/${new Date(day?.date).getMonth() + 1}</small>
                    </th>
                  `,
                    )
                    .join("")}
                  <th rowspan="2">Present/Total</th>
                  <th rowspan="2">Percentage</th>
                </tr>
              </thead>
              <tbody>
                ${allData
                  ?.map((student: any, index: number) => {
                    const studentDaysData =
                      student.days ||
                      student.monthData ||
                      student.attendance ||
                      [];
                    const presentDays = studentDaysData.filter(
                      (day: any) => day.status === "Present",
                    ).length;
                    const totalDays = studentDaysData.length;
                    const percentage =
                      totalDays > 0
                        ? Math.round((presentDays / totalDays) * 100)
                        : 0;

                    return `
                    <tr>
                      <td>${index + 1}</td>
                      <td>${student.RollNo}</td>
                      <td class="student-name">${student.studentName}</td>
                      ${studentDaysData
                        .map(
                          (day: any) => `
                        <td class="${day.status === "Present" ? "present" : day.status === "Late" ? "late" : "absent"}">
                          ${day.status === "Present" ? "P" : day.status === "Late" ? "L" : "A"}
                        </td>
                      `,
                        )
                        .join("")}
                      <td>${presentDays} / ${totalDays}</td>
                      <td style="color: ${percentage >= 90 ? "#28a745" : percentage >= 75 ? "#fd7e14" : "#dc3545"}">
                        <strong>${percentage}%</strong>
                      </td>
                    </tr>
                  `;
                  })
                  .join("")}
              </tbody>
            </table>

            <div class="legend">
              <div class="legend-item">
                <div class="legend-box present"></div>
                <span>Present (P)</span>
              </div>
              <div class="legend-item">
                <div class="legend-box late"></div>
                <span>Late (L)</span>
              </div>
              <div class="legend-item">
                <div class="legend-box absent"></div>
                <span>Absent (A)</span>
              </div>
            </div>

            <div class="criteria">
              <h4>📊 Attendance Criteria:</h4>
              <div class="criteria-grid">
                <div>🟢 Excellent: 90% and above</div>
                <div>🟡 Good: 75% - 89%</div>
                <div>🔴 Below Average: Below 75%</div>
              </div>
            </div>

            <div class="signature-section">
              <div class="signature-box">
                <div class="signature-line">
                  <strong>Class Teacher</strong><br>
                  <small>Signature & Date</small>
                </div>
              </div>
              <div class="signature-box">
                <div class="signature-line">
                  <strong>Principal</strong><br>
                  <small>Signature & Date</small>
                </div>
              </div>
            </div>

            <div class="footer">
              <p><strong>📄 This is an official document of ${authAdmin?.organizationName || "School"}.</strong></p>
              <p>If found, please return to the school office. | Generated on ${reportDate}</p>
            </div>
          </div>
        </body>
      </html>
    `;

      printWindow.document.write(htmlContent);
      printWindow.document.close();

      // Wait for content to load then print
      printWindow.onload = () => {
        printWindow.print();
        printWindow.close();
      };
    } catch (error) {
      console.error("Error printing report:", error);
      alert("Error printing report. Please try again.");
    }
  };

  return (
    <div className="w-full">
      {/* Action Buttons */}
      <div className="flex gap-4 mb-6 print:hidden">
        <Button onClick={handlePrint} className="flex items-center gap-2">
          <Printer className="w-4 h-4" />
          Print Report
        </Button>
      </div>

      {/* Report Content */}
      <div
        id="report-content"
        className="mx-auto max-w-6xl w-full p-8 bg-white print:p-4 print:max-w-none"
      >
        {/* School Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            <div className="school-name text-3xl font-bold text-gray-800 mb-3">
              {authAdmin?.organizationName}
            </div>
          </h2>
          <div className="space-y-2">
            <p className="text-lg font-semibold text-gray-700">
              {allData[0]?.Class} - {allData[0]?.Section} | {reportPeriod}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-medium">Period:</span>{" "}
              {formatDate(startDate)} to {formatDate(endDate)}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-medium">Report Generated on:</span>{" "}
              {reportDate}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-medium">Total Days:</span>{" "}
              {daysData?.length || 0}
            </p>
          </div>
        </div>

        {/* Summary Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 print:hidden">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {allData.length}
            </div>
            <div className="text-sm text-blue-800 font-medium">
              Total Students
            </div>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {daysData?.length || 0}
            </div>
            <div className="text-sm text-green-800 font-medium">Total Days</div>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {Math.round(
                (allData.reduce((acc: number, student: any) => {
                  const studentDaysData =
                    student.days ||
                    student.monthData ||
                    student.attendance ||
                    [];
                  return (
                    acc +
                    studentDaysData.filter(
                      (day: any) => day.status === "Present",
                    ).length
                  );
                }, 0) /
                  (allData.length * (daysData?.length || 1))) *
                  100,
              )}
              %
            </div>
            <div className="text-sm text-purple-800 font-medium">
              Average Attendance
            </div>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {
                allData.filter((student: any) => {
                  const studentDaysData =
                    student.days ||
                    student.monthData ||
                    student.attendance ||
                    [];
                  const presentDays = studentDaysData.filter(
                    (day: any) => day.status === "Present",
                  ).length;
                  const totalDays = studentDaysData.length;
                  const percentage =
                    totalDays > 0 ? (presentDays / totalDays) * 100 : 0;
                  return percentage < 75;
                }).length
              }
            </div>
            <div className="text-sm text-orange-800 font-medium">Below 75%</div>
          </div>
        </div>

        {/* Attendance Table */}
        <div className="overflow-x-auto mb-8">
          <table className="w-full border-collapse border border-gray-300 print:text-xs">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-3 text-left font-semibold print:px-2 print:py-2">
                  S.No.
                </th>
                <th className="border border-gray-300 px-4 py-3 text-left font-semibold print:px-2 print:py-2">
                  Roll No.
                </th>
                <th className="border border-gray-300 px-4 py-3 text-left font-semibold print:px-2 print:py-2">
                  Student Name
                </th>

                {daysData?.map((day: any, dayIndex: number) => (
                  <th
                    key={`${day.date}-${dayIndex}`}
                    className="border border-gray-300 px-3 py-3 text-center font-semibold print:px-1 print:py-2"
                  >
                    <div className="font-medium">
                      {day?.dayname?.substring(0, 3) ||
                        new Date(day?.date).toLocaleDateString("en-US", {
                          weekday: "short",
                        })}
                    </div>
                    <div className="text-xs text-gray-600 font-normal">
                      {new Date(day?.date).getDate()}/
                      {new Date(day?.date).getMonth() + 1}
                    </div>
                  </th>
                ))}

                <th className="border border-gray-300 px-4 py-3 text-center font-semibold print:px-2 print:py-2">
                  Present/Total
                </th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold print:px-2 print:py-2">
                  Percentage
                </th>
              </tr>
            </thead>
            <tbody>
              {allData?.map((student: any, index: number) => {
                const studentDaysData =
                  student.days || student.monthData || student.attendance || [];
                const presentDays = studentDaysData.filter(
                  (day: any) => day.status === "Present",
                ).length;
                const totalDays = studentDaysData.length;
                const percentage =
                  totalDays > 0
                    ? Math.round((presentDays / totalDays) * 100)
                    : 0;

                return (
                  <tr
                    key={student.RollNo}
                    className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                  >
                    <td className="border border-gray-300 px-4 py-3 text-center font-medium print:px-2 print:py-2">
                      {index + 1}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 font-medium print:px-2 print:py-2">
                      {student.RollNo}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 print:px-2 print:py-2">
                      {student.studentName}
                    </td>

                    {studentDaysData?.map((day: any, dayIndex: number) => (
                      <td
                        key={`${day.date}-${dayIndex}`}
                        className="border border-gray-300 px-3 py-3 text-center print:px-1 print:py-2"
                      >
                        {day.status === "Present" ? (
                          <span className="inline-block px-2 py-1 text-xs font-bold bg-green-100 text-green-700 rounded print:px-1 print:py-0">
                            P
                          </span>
                        ) : day.status === "Late" ? (
                          <span className="inline-block px-2 py-1 text-xs font-bold bg-orange-100 text-orange-700 rounded print:px-1 print:py-0">
                            L
                          </span>
                        ) : (
                          <span className="inline-block px-2 py-1 text-xs font-bold bg-red-100 text-red-700 rounded print:px-1 print:py-0">
                            A
                          </span>
                        )}
                      </td>
                    ))}

                    <td className="border border-gray-300 px-4 py-3 text-center font-medium print:px-2 print:py-2">
                      {presentDays} / {totalDays}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-center print:px-2 print:py-2">
                      <span
                        className={`font-bold ${
                          percentage >= 90
                            ? "text-green-600"
                            : percentage >= 75
                              ? "text-orange-600"
                              : "text-red-600"
                        }`}
                      >
                        {percentage}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="flex gap-8 justify-center mb-8 text-sm print:gap-4">
          <div className="flex items-center gap-2">
            <span className="inline-block px-2 py-1 text-xs font-bold bg-green-100 text-green-700 rounded">
              P
            </span>
            <span className="font-medium">Present</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block px-2 py-1 text-xs font-bold bg-orange-100 text-orange-700 rounded">
              L
            </span>
            <span className="font-medium">Late</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block px-2 py-1 text-xs font-bold bg-red-100 text-red-700 rounded">
              A
            </span>
            <span className="font-medium">Absent</span>
          </div>
        </div>

        {/* Attendance Criteria */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8 print:bg-gray-100 print:border-gray-300">
          <h4 className="font-semibold text-yellow-800 mb-2 print:text-gray-800">
            📊 Attendance Criteria:
          </h4>
          <div className="text-sm text-yellow-700 grid grid-cols-1 md:grid-cols-3 gap-2 print:text-gray-700 print:grid-cols-3">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <span>Excellent: 90% and above</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
              <span>Good: 75% - 89%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
              <span>Below Average: Below 75%</span>
            </div>
          </div>
        </div>

        {/* Signature Section */}
        <div className="flex justify-between mt-20 pt-8 print:mt-10 print:pt-4">
          <div className="text-center">
            <div className="border-t-2 border-gray-600 pt-3 w-48 print:w-32">
              <div className="font-semibold text-gray-800">Class Teacher</div>
              <div className="text-sm text-gray-600 mt-1">Signature & Date</div>
            </div>
          </div>
          <div className="text-center">
            <div className="border-t-2 border-gray-600 pt-3 w-48 print:w-32">
              <div className="font-semibold text-gray-800">Principal</div>
              <div className="text-sm text-gray-600 mt-1">Signature & Date</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-gray-500 mt-16 pt-6 border-t border-gray-300 print:mt-8 print:pt-4">
          <p className="mb-2 font-medium">
            📄 This is an official document of {authAdmin?.organizationName}.
          </p>
          <p>
            If found, please return to the school office. | Generated on{" "}
            {reportDate} | For queries: info@school.edu
          </p>
        </div>
      </div>
    </div>
  );
}
