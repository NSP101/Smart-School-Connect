import { useState, useRef } from 'react';
import { Download, Printer, Award, GraduationCap } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import { mockRankCards, mockExaminations } from '../../data/mockExams';
import { mockStudents } from '../../data/mockStudents';
import { calculateGrade, getGradeColor, cn, formatDate } from '../../utils';
import { toast } from 'sonner';

const student = mockStudents[0];
const publishedCards = mockRankCards.filter(rc => rc.studentId === 'STU001' && rc.status === 'Published');

function RankCardView({ rc }: { rc: typeof publishedCards[0] }) {
  return (
    <div id="rank-card-print" className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary-500 p-6 text-white">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center border-2 border-white/30">
              <GraduationCap size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-wide">GREEN VALLEY INTERNATIONAL SCHOOL</h1>
              <p className="text-white/70 text-sm">Excellence in Education since 1995</p>
              <p className="text-white/70 text-xs">Accredited School · CBSE Affiliated · Bangalore</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-white/60 text-xs uppercase tracking-wider">Report Card</p>
            <p className="text-lg font-bold">{rc.examinationName}</p>
            <p className="text-white/70 text-sm">{rc.academicYear}</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Student Info */}
        <div className="grid sm:grid-cols-2 gap-4 mb-6 p-4 bg-slate-50 rounded-2xl">
          <div className="space-y-2">
            {[
              { l: 'Student Name', v: student.name },
              { l: 'Admission No.', v: student.admissionNumber },
              { l: 'Roll Number', v: student.rollNumber },
              { l: 'Date of Birth', v: formatDate(student.dateOfBirth) },
            ].map(({ l, v }) => (
              <div key={l} className="flex gap-2 text-sm">
                <span className="text-slate-400 w-32 flex-shrink-0">{l}:</span>
                <span className="font-semibold text-slate-800">{v}</span>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            {[
              { l: 'Class & Section', v: `Class ${rc.className} – ${rc.section}` },
              { l: 'Academic Year', v: rc.academicYear },
              { l: 'Attendance', v: `${rc.attendancePercentage}%` },
              { l: 'Class Rank', v: `#${rc.classRank} of 32` },
            ].map(({ l, v }) => (
              <div key={l} className="flex gap-2 text-sm">
                <span className="text-slate-400 w-32 flex-shrink-0">{l}:</span>
                <span className="font-semibold text-slate-800">{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Marks Table */}
        <div className="mb-6">
          <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide">Subject-wise Performance</h3>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-800 text-white">
                  <th className="text-left px-4 py-3 font-semibold">Subject</th>
                  <th className="text-center px-3 py-3 font-semibold">Max</th>
                  <th className="text-center px-3 py-3 font-semibold">Obtained</th>
                  <th className="text-center px-3 py-3 font-semibold">%</th>
                  <th className="text-center px-3 py-3 font-semibold">Grade</th>
                  <th className="text-left px-4 py-3 font-semibold">Teacher Remarks</th>
                </tr>
              </thead>
              <tbody>
                {rc.subjectMarks.map((sm, i) => (
                  <tr key={sm.subjectId} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                    <td className="px-4 py-3 font-medium text-slate-700">{sm.subjectName}</td>
                    <td className="px-3 py-3 text-center text-slate-500">{sm.maxMarks}</td>
                    <td className="px-3 py-3 text-center font-bold text-slate-800">{sm.marksObtained}</td>
                    <td className="px-3 py-3 text-center text-slate-600">{sm.percentage}%</td>
                    <td className="px-3 py-3 text-center">
                      <span className={cn('inline-flex items-center justify-center w-9 h-7 rounded-lg text-xs font-bold', getGradeColor(sm.grade))}>
                        {sm.grade}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 max-w-[200px]">{sm.teacherRemarks}</td>
                  </tr>
                ))}
                <tr className="bg-primary text-white font-bold">
                  <td className="px-4 py-3">TOTAL</td>
                  <td className="px-3 py-3 text-center">{rc.maxTotalMarks}</td>
                  <td className="px-3 py-3 text-center">{rc.totalMarks}</td>
                  <td className="px-3 py-3 text-center">{rc.overallPercentage.toFixed(1)}%</td>
                  <td className="px-3 py-3 text-center">{rc.overallGrade}</td>
                  <td className="px-4 py-3 text-xs opacity-80">Rank: #{rc.classRank}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary */}
        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Total Marks', value: `${rc.totalMarks}/${rc.maxTotalMarks}`, color: 'bg-primary-50 text-primary' },
            { label: 'Overall %', value: `${rc.overallPercentage.toFixed(1)}%`, color: 'bg-green-50 text-green-700' },
            { label: 'Class Rank', value: `#${rc.classRank}`, color: 'bg-amber-50 text-amber-700' },
          ].map(s => (
            <div key={s.label} className={`rounded-2xl p-4 text-center ${s.color}`}>
              <p className="text-xs opacity-70 mb-1">{s.label}</p>
              <p className="text-2xl font-black">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Remarks */}
        <div className="space-y-3">
          <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
            <p className="text-xs font-bold text-blue-700 uppercase tracking-wide mb-1">Class Teacher Remarks</p>
            <p className="text-sm text-blue-800 italic">"{rc.classTeacherRemarks}"</p>
            <p className="text-xs text-blue-500 mt-1">— Priya Sharma, Class Teacher</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
            <p className="text-xs font-bold text-slate-600 uppercase tracking-wide mb-1">Principal Remarks</p>
            <p className="text-sm text-slate-700 italic">"{rc.principalRemarks}"</p>
            <p className="text-xs text-slate-400 mt-1">— Dr. R. Krishnamurthy, Principal</p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-6 pt-4 border-t border-slate-200 gap-3">
          <p className="text-xs text-slate-400">Published: {formatDate(rc.publishedAt || rc.createdAt)}</p>
          <p className="text-xs text-slate-400 text-center">This is an official digital report card of Green Valley International School.</p>
          <div className="text-right">
            <div className="w-24 border-b border-slate-400 mb-1" />
            <p className="text-xs text-slate-400">Principal Signature</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StudentRankCard() {
  const [selectedExamId, setSelectedExamId] = useState(publishedCards[0]?.examinationId || '');
  const selectedCard = publishedCards.find(rc => rc.examinationId === selectedExamId) || publishedCards[0];

  const handleDownloadPDF = async () => {
    try {
      toast.loading('Generating PDF...');
      const { default: jsPDF } = await import('jspdf');
      const { default: autoTable } = await import('jspdf-autotable');
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

      // Header
      doc.setFillColor(79, 70, 229);
      doc.rect(0, 0, 210, 40, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('GREEN VALLEY INTERNATIONAL SCHOOL', 105, 15, { align: 'center' });
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text('Official Report Card', 105, 23, { align: 'center' });
      doc.text(`${selectedCard.examinationName} | ${selectedCard.academicYear}`, 105, 30, { align: 'center' });

      // Student info
      doc.setTextColor(30, 41, 59);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.text('STUDENT DETAILS', 14, 50);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      const info = [
        [`Student Name: ${student.name}`, `Class: ${selectedCard.className}-${selectedCard.section}`],
        [`Admission No.: ${student.admissionNumber}`, `Roll No.: ${student.rollNumber}`],
        [`Academic Year: ${selectedCard.academicYear}`, `Attendance: ${selectedCard.attendancePercentage}%`],
      ];
      info.forEach((row, i) => {
        doc.text(row[0], 14, 58 + i * 7);
        doc.text(row[1], 110, 58 + i * 7);
      });

      // Marks table
      autoTable(doc, {
        startY: 82,
        head: [['Subject', 'Max Marks', 'Marks Obtained', 'Percentage', 'Grade', 'Remarks']],
        body: [
          ...selectedCard.subjectMarks.map(sm => [
            sm.subjectName, sm.maxMarks, sm.marksObtained, `${sm.percentage}%`, sm.grade, sm.teacherRemarks
          ]),
          ['TOTAL', selectedCard.maxTotalMarks, selectedCard.totalMarks, `${selectedCard.overallPercentage.toFixed(1)}%`, selectedCard.overallGrade, `Rank: #${selectedCard.classRank}`],
        ],
        headStyles: { fillColor: [79, 70, 229], textColor: 255, fontSize: 8, fontStyle: 'bold' },
        bodyStyles: { fontSize: 8 },
        alternateRowStyles: { fillColor: [248, 250, 252] },
        footStyles: { fillColor: [79, 70, 229], textColor: 255, fontStyle: 'bold' },
        columnStyles: { 5: { cellWidth: 50 } },
        margin: { left: 14, right: 14 },
      });

      const finalY = (doc as any).lastAutoTable.finalY + 10;

      // Remarks
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.text('Class Teacher Remarks:', 14, finalY);
      doc.setFont('helvetica', 'italic');
      doc.setTextColor(100, 116, 139);
      const lines = doc.splitTextToSize(`"${selectedCard.classTeacherRemarks}"`, 182);
      doc.text(lines, 14, finalY + 6);

      doc.setTextColor(30, 41, 59);
      doc.setFont('helvetica', 'bold');
      doc.text('Principal Remarks:', 14, finalY + 22);
      doc.setFont('helvetica', 'italic');
      doc.setTextColor(100, 116, 139);
      doc.text(`"${selectedCard.principalRemarks}"`, 14, finalY + 28);

      doc.save(`RankCard_${student.name.replace(' ', '_')}_${selectedCard.examinationName.replace(' ', '_')}.pdf`);
      toast.dismiss();
      toast.success('PDF downloaded successfully!');
    } catch (error) {
      toast.dismiss();
      toast.error('Failed to generate PDF');
    }
  };

  const handlePrint = () => {
    window.print();
    toast.success('Print dialog opened');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHeader title="Digital Rank Card" subtitle="Official school report card — view, download, or print" actions={
        <div className="flex gap-2">
          <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-medium transition-colors">
            <Printer size={15} /> Print
          </button>
          <button onClick={handleDownloadPDF} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white hover:bg-primary-600 text-sm font-medium transition-colors shadow-sm">
            <Download size={15} /> Download PDF
          </button>
        </div>
      } />

      {/* Exam Selector */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">Select Examination</h3>
        <div className="flex flex-wrap gap-2">
          {publishedCards.map(rc => (
            <button key={rc.examinationId} onClick={() => setSelectedExamId(rc.examinationId)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${selectedExamId === rc.examinationId ? 'bg-primary text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              {rc.examinationName}
            </button>
          ))}
        </div>
      </div>

      {selectedCard && <RankCardView rc={selectedCard} />}
    </div>
  );
}
