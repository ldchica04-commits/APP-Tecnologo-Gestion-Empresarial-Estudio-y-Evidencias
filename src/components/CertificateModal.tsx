import React, { useRef, useState, useEffect } from 'react';
import { EvaluationResult } from '../types';
import { SenaLogo } from './SenaLogo';
import { COMPETENCY_INFO } from '../data/senaData';
import { Printer, X, CheckCircle2, XCircle, Award, Calendar, Download, Loader2, Image as ImageIcon } from 'lucide-react';
import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';

interface CertificateModalProps {
  result: EvaluationResult;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ result, onClose }) => {
  const sheetRef = useRef<HTMLDivElement>(null);
  const scrollWrapRef = useRef<HTMLDivElement>(null);
  const printImgRef = useRef<HTMLImageElement>(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isExportingPng, setIsExportingPng] = useState(false);
  const [isPreparingImagePrint, setIsPreparingImagePrint] = useState(false);
  const [printImageUrl, setPrintImageUrl] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const qCount = result.questionResults.length;
  const isCompact = qCount >= 8 && qCount <= 10;
  const isUltraCompact = qCount >= 11;

  useEffect(() => {
    const handleAfterPrint = () => {
      setPrintImageUrl(null);
    };
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, []);

  const captureLetterCanvas = async (): Promise<HTMLCanvasElement> => {
    const el = sheetRef.current;
    if (!el) {
      throw new Error('No se encontró la vista de la constancia para exportar.');
    }
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const scrollEl = scrollWrapRef.current;
    const prevScrollTop = scrollEl ? scrollEl.scrollTop : 0;
    const prevScrollLeft = scrollEl ? scrollEl.scrollLeft : 0;
    if (scrollEl) {
      scrollEl.scrollTop = 0;
      scrollEl.scrollLeft = 0;
    }

    try {
      return await html2canvas(el, {
        scale: 2.5,
        useCORS: true,
        backgroundColor: '#ffffff',
        width: el.scrollWidth,
        height: el.scrollHeight,
        windowWidth: 1200,
        windowHeight: 1400,
        scrollX: 0,
        scrollY: 0,
        logging: false,
        onclone: (clonedDoc) => {
          const clonedBackdrop = clonedDoc.querySelector('[data-cert-backdrop="true"]') as HTMLElement | null;
          const clonedModal = clonedDoc.querySelector('[data-cert-modal="true"]') as HTMLElement | null;
          const clonedScroll = clonedDoc.querySelector('[data-cert-scroll="true"]') as HTMLElement | null;
          const clonedSheet = clonedDoc.querySelector('[data-letter-sheet="true"]') as HTMLElement | null;
          if (clonedBackdrop) {
            clonedBackdrop.style.position = 'static';
            clonedBackdrop.style.display = 'block';
            clonedBackdrop.style.overflow = 'visible';
            clonedBackdrop.style.padding = '0';
            clonedBackdrop.style.background = '#ffffff';
          }
          if (clonedModal) {
            clonedModal.style.display = 'block';
            clonedModal.style.maxHeight = 'none';
            clonedModal.style.height = 'auto';
            clonedModal.style.overflow = 'visible';
            clonedModal.style.border = 'none';
            clonedModal.style.boxShadow = 'none';
          }
          if (clonedScroll) {
            clonedScroll.style.overflow = 'visible';
            clonedScroll.style.padding = '0';
            clonedScroll.style.height = 'auto';
            clonedScroll.scrollTop = 0;
            clonedScroll.scrollLeft = 0;
          }
          if (clonedSheet) {
            clonedSheet.style.boxShadow = 'none';
            clonedSheet.style.border = 'none';
            clonedSheet.style.margin = '0';
          }
        },
      });
    } finally {
      if (scrollEl) {
        scrollEl.scrollTop = prevScrollTop;
        scrollEl.scrollLeft = prevScrollLeft;
      }
    }
  };

  const handleDownloadPdf = async () => {
    if (isExportingPdf || isExportingPng || isPreparingImagePrint) return;
    setExportError(null);
    setIsExportingPdf(true);
    try {
      const canvas = await captureLetterCanvas();
      const imgData = canvas.toDataURL('image/png', 1.0);

      // US Letter dimensions in mm: 215.9 x 279.4
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'letter',
        compress: true,
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgRatio = canvas.width / canvas.height;

      let renderWidth = pageWidth;
      let renderHeight = renderWidth / imgRatio;
      if (renderHeight > pageHeight) {
        renderHeight = pageHeight;
        renderWidth = renderHeight * imgRatio;
      }

      const offsetX = (pageWidth - renderWidth) / 2;
      const offsetY = (pageHeight - renderHeight) / 2;

      pdf.addImage(imgData, 'PNG', offsetX, offsetY, renderWidth, renderHeight, undefined, 'FAST');

      const safeId = (result.certificateId || 'SENA').replace(/[^a-zA-Z0-9_-]/g, '_');
      pdf.save(`Constancia_${safeId}.pdf`);
    } catch (err) {
      console.error('Error generating Letter PDF:', err);
      setExportError('No se pudo generar el PDF directamente. Intenta imprimir en formato Carta.');
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleDownloadPng = async () => {
    if (isExportingPdf || isExportingPng || isPreparingImagePrint) return;
    setExportError(null);
    setIsExportingPng(true);
    try {
      const canvas = await captureLetterCanvas();
      const dataUrl = canvas.toDataURL('image/png', 1.0);
      const safeId = (result.certificateId || 'SENA').replace(/[^a-zA-Z0-9_-]/g, '_');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `Constancia_${safeId}_Carta.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Error generating Letter PNG:', err);
      setExportError('No se pudo generar la imagen tamaño carta.');
    } finally {
      setIsExportingPng(false);
    }
  };

  const handlePrintAsLetterImage = async () => {
    if (isExportingPdf || isExportingPng || isPreparingImagePrint) return;
    setExportError(null);
    setIsPreparingImagePrint(true);
    try {
      const canvas = await captureLetterCanvas();
      const dataUrl = canvas.toDataURL('image/png', 1.0);
      setPrintImageUrl(dataUrl);

      // Wait for React to mount the <img> and finish decoding before invoking window.print()
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setTimeout(() => resolve(), 60);
          });
        });
      });

      const mountedImg = printImgRef.current;
      if (mountedImg && mountedImg.decode) {
        await mountedImg.decode().catch(() => {});
      }

      window.print();
    } catch (err) {
      console.error('Error preparing Letter image print:', err);
      setPrintImageUrl(null);
      window.print();
    } finally {
      setIsPreparingImagePrint(false);
    }
  };

  return (
    <div
      data-cert-backdrop="true"
      className="fixed inset-0 z-[80] overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 print:p-0 print:bg-white print:static print:block print:overflow-visible"
    >
      <div
        data-cert-modal="true"
        className="relative w-full max-w-[896px] bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 print:shadow-none print:border-none print:max-w-full print:rounded-none print:overflow-visible print:block print:h-auto flex flex-col max-h-[92vh] sm:max-h-[95vh] print:max-h-none"
      >

        {/* Printable Document Container - Letter Size Sheet Preview (816x1056px = 8.5x11in) */}
        <div
          ref={scrollWrapRef}
          data-cert-scroll="true"
          className={`overflow-auto p-3 sm:p-5 bg-slate-100/90 print:p-0 print:bg-white print:overflow-visible flex-1 ${
            printImageUrl ? 'print:hidden' : ''
          }`}
        >
          <div
            ref={sheetRef}
            data-letter-sheet="true"
            className={`w-[816px] min-h-[1056px] mx-auto bg-white text-slate-900 font-sans shadow-md border border-slate-200 print:shadow-none print:border-none print:w-full print:min-h-0 flex flex-col justify-between ${
              isUltraCompact ? 'px-7 py-5' : isCompact ? 'px-7 py-5.5' : 'px-8 py-6'
            }`}
          >
            <div>
              {/* 1. ENCABEZADO EN TABLA EN LA PARTE SUPERIOR */}
              <table className={`w-full border-collapse border border-slate-400 text-xs ${isUltraCompact ? 'mb-1.5' : isCompact ? 'mb-2' : 'mb-2.5'}`}>
                <tbody>
                  <tr>
                    {/* Cuadrante Izquierdo: Logo SENA */}
                    <td className={`w-1/4 border border-slate-400 text-center align-middle bg-slate-50/60 ${isUltraCompact ? 'p-1.5' : 'p-2'}`}>
                      <div className="flex flex-col items-center justify-center">
                        <SenaLogo
                          className={isUltraCompact ? 'h-9 w-auto' : 'h-10 w-auto'}
                          variant="color"
                          showText={true}
                          textClassName="text-[6.5px] leading-[1.15] tracking-normal text-left"
                        />
                        <span className="text-[8px] font-bold text-[#00324D] uppercase mt-1 tracking-wider">
                          SENA · Regional Colombia
                        </span>
                      </div>
                    </td>

                    {/* Cuadrante Central: Título "Evidencia de Conocimiento" */}
                    <td className={`w-2/4 border border-slate-400 text-center align-middle ${isUltraCompact ? 'p-1.5' : 'p-2'}`}>
                      <div className="text-[8.5px] font-extrabold uppercase text-[#007832] tracking-wider">
                        Servicio Nacional de Aprendizaje · Dirección de Formación
                      </div>
                      <h1 className={`font-black uppercase text-[#00324D] tracking-wide my-0.5 font-display ${isUltraCompact ? 'text-[14px]' : 'text-[15px]'}`}>
                        EVIDENCIA DE CONOCIMIENTO
                      </h1>
                      <div className="text-[9.5px] text-slate-700 font-bold">
                        Instrumento de Evaluación y Constancia Oficial de Aprendizaje
                      </div>
                      <div className="text-[8px] text-slate-500 font-medium mt-0.5">
                        Sistema de Gestión de la Calidad y Evaluación Formativa · Formato Carta
                      </div>
                    </td>

                    {/* Cuadrante Lateral / Fecha de la Evidencia */}
                    <td className={`w-1/4 border border-slate-400 text-center align-middle bg-slate-50/60 ${isUltraCompact ? 'p-1.5' : 'p-2'}`}>
                      <div className="text-[8px] uppercase font-bold text-slate-500">
                        Fecha de la Evidencia
                      </div>
                      <div className="text-[11px] font-bold text-slate-900 my-0.5 flex items-center justify-center gap-1">
                        <Calendar className="w-3 h-3 text-[#39A900] inline shrink-0" />
                        <span>{result.completedAt}</span>
                      </div>
                      <div className="text-[7.5px] uppercase font-semibold text-slate-400 mt-0.5">
                        Código de Registro
                      </div>
                      <div className="text-[8.5px] font-mono font-bold text-slate-900 bg-white border border-slate-300 px-1.5 py-0.5 rounded inline-block mt-0.5">
                        {result.certificateId}
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* 2. DATOS DEL APRENDIZ */}
              <table
                className={`w-full border-collapse border border-slate-400 ${
                  isUltraCompact ? 'text-[8.5px] mb-1.5' : isCompact ? 'text-[9px] mb-2' : 'text-[9.5px] mb-2'
                }`}
              >
                <thead>
                  <tr className="bg-slate-100 text-[#00324D] border-b border-slate-400 font-bold text-[8.5px] uppercase">
                    <th colSpan={4} className="py-0.5 px-2 text-left tracking-wider">
                      I. Datos Generales del Aprendiz
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-300">
                    <td className="py-[3px] px-2 font-bold text-slate-600 bg-slate-50/70 w-1/5">Nombre del Aprendiz:</td>
                    <td className="py-[3px] px-2 font-bold text-slate-900 w-[30%]">{result.apprentice.fullName}</td>
                    <td className="py-[3px] px-2 font-bold text-slate-600 bg-slate-50/70 w-1/5">Documento Identidad:</td>
                    <td className="py-[3px] px-2 font-semibold text-slate-800 w-[30%]">
                      {result.apprentice.docType} {result.apprentice.docNumber}
                    </td>
                  </tr>
                  <tr className="border-b border-slate-300">
                    <td className="py-[3px] px-2 font-bold text-slate-600 bg-slate-50/70">Número de Ficha:</td>
                    <td className="py-[3px] px-2 font-mono font-bold text-slate-900">{result.apprentice.ficha}</td>
                    <td className="py-[3px] px-2 font-bold text-slate-600 bg-slate-50/70">Estilo de Aprendizaje (Kolb):</td>
                    <td className="py-[3px] px-2 font-bold text-[#007832]">
                      {result.apprentice.kolbResult?.style || result.evaluatedStyle} ({result.evaluatedStyleTag})
                    </td>
                  </tr>
                  <tr>
                    <td className="py-[3px] px-2 font-bold text-slate-600 bg-slate-50/70">Centro y Regional:</td>
                    <td colSpan={3} className="py-[3px] px-2 text-slate-700">
                      {result.apprentice.center} · {result.apprentice.regional}
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* 3. INFORMACIÓN DE LA COMPETENCIA Y RAP */}
              <table
                className={`w-full border-collapse border border-slate-400 ${
                  isUltraCompact ? 'text-[8.5px] mb-1.5' : isCompact ? 'text-[9px] mb-2' : 'text-[9.5px] mb-2'
                }`}
              >
                <thead>
                  <tr className="bg-slate-100 text-[#00324D] border-b border-slate-400 font-bold text-[8.5px] uppercase">
                    <th colSpan={4} className="py-0.5 px-2 text-left tracking-wider">
                      II. Información de la Competencia Laboral y Resultado de Aprendizaje (RAP)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-300">
                    <td className="py-[3px] px-2 font-bold text-slate-600 bg-slate-50/70 w-1/5">Programa Formativo:</td>
                    <td className="py-[3px] px-2 font-bold text-slate-900 w-[30%]">
                      {COMPETENCY_INFO.program} (Cód. {COMPETENCY_INFO.programCode})
                    </td>
                    <td className="py-[3px] px-2 font-bold text-slate-600 bg-slate-50/70 w-1/5">Técnica de Evaluación:</td>
                    <td className="py-[3px] px-2 text-slate-800 font-medium w-[30%] leading-tight">
                      {result.evaluationTechnique || 'Estudio de Casos y Pruebas Diferenciadas'}
                    </td>
                  </tr>
                  <tr className="border-b border-slate-300">
                    <td className="py-[3px] px-2 font-bold text-slate-600 bg-slate-50/70">Norma Competencia:</td>
                    <td colSpan={3} className="py-[3px] px-2 text-slate-900 leading-tight">
                      <strong className="font-mono text-[#007832]">{result.competencyCode || COMPETENCY_INFO.code}</strong> - {result.competencyName || COMPETENCY_INFO.name}
                    </td>
                  </tr>
                  <tr className="border-b border-slate-300">
                    <td className="py-[3px] px-2 font-bold text-slate-600 bg-slate-50/70">Resultado (RAP):</td>
                    <td className="py-[3px] px-2 font-extrabold text-[#00324D] leading-tight">
                      {result.rapCode}: {result.rapTitle}
                    </td>
                    <td className="py-[3px] px-2 font-bold text-slate-600 bg-slate-50/70">Instrumento:</td>
                    <td className="py-[3px] px-2 text-slate-800 leading-tight">
                      {result.evaluationInstrument || 'Cuestionario de Casos y Criterios'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-[3px] px-2 font-bold text-slate-600 bg-slate-50/70">Concepto Oficial:</td>
                    <td colSpan={3} className="py-[3px] px-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded font-black ${
                            isUltraCompact ? 'text-[9.5px]' : 'text-[10.5px]'
                          } ${
                            result.isApproved
                              ? 'bg-emerald-100 text-[#007832] border border-emerald-400'
                              : 'bg-rose-100 text-rose-800 border border-rose-400'
                          }`}
                        >
                          {result.concept} ({result.percentage}%)
                        </span>
                        <span className="text-[9px] text-slate-600 font-semibold">
                          · Calificación: <strong>{result.score} de {result.maxScore} aciertos</strong> (Criterio aprobatorio: ≥ 70%)
                        </span>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* 4. TABLA DE EVALUACIÓN: PREGUNTA, RESPUESTA CORRECTA Y ESTADO */}
              <div className={isUltraCompact ? 'mb-1.5' : 'mb-2'}>
                <div className="text-[8.5px] uppercase font-bold text-[#00324D] tracking-wider mb-1 flex items-center justify-between">
                  <span>III. Desglose de Reactivos: Pregunta, Respuesta Correcta y Estado</span>
                  <span className="text-[8px] text-slate-500 font-medium">
                    Total reactivos evaluados: {qCount}
                  </span>
                </div>

                <table
                  className={`w-full border-collapse border border-slate-400 ${
                    isUltraCompact ? 'text-[7.7px]' : isCompact ? 'text-[8.4px]' : 'text-[9px]'
                  }`}
                >
                  <thead>
                    <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-400 uppercase text-[8px]">
                      <th className="py-1 px-1 w-6 text-center border-r border-slate-400">#</th>
                      <th className="py-1 px-1.5 text-left border-r border-slate-400">Pregunta y Contexto Situacional</th>
                      <th className="py-1 px-1.5 text-left border-r border-slate-400 w-[37%]">Respuesta Correcta</th>
                      <th className="py-1 px-1.5 text-center w-20">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-300">
                    {result.questionResults.map((q) => {
                      const cellPad = isUltraCompact ? 'py-[2px] px-1.5' : isCompact ? 'py-[3px] px-1.5' : 'py-1 px-1.5';
                      return (
                        <tr key={q.questionNumber} className={q.isCorrect ? 'bg-white' : 'bg-rose-50/20'}>
                          <td className={`${cellPad} text-center font-bold text-slate-700 border-r border-slate-300 align-top`}>
                            {q.questionNumber}
                          </td>
                          <td className={`${cellPad} text-slate-900 border-r border-slate-300 align-top`}>
                            <div className="font-semibold leading-[1.2]">{q.questionText}</div>
                            {q.scenario && (
                              <div
                                className={`text-slate-500 mt-0.5 leading-[1.15] ${
                                  isUltraCompact ? 'text-[6.8px]' : isCompact ? 'text-[7.3px]' : 'text-[8px]'
                                }`}
                              >
                                <span className="font-semibold text-slate-600">Contexto:</span> {q.scenario}
                              </div>
                            )}
                          </td>
                          <td className={`${cellPad} text-emerald-950 border-r border-slate-300 align-top`}>
                            <div className="font-medium leading-[1.2] text-emerald-900">{q.correctOptionText}</div>
                            {!q.isCorrect && (
                              <div
                                className={`text-rose-700 mt-0.5 font-medium leading-[1.15] ${
                                  isUltraCompact ? 'text-[6.8px]' : isCompact ? 'text-[7.3px]' : 'text-[8px]'
                                }`}
                              >
                                Aprendiz seleccionó: {q.selectedOptionText}
                              </div>
                            )}
                          </td>
                          <td className={`${cellPad} text-center align-top whitespace-nowrap`}>
                            {q.isCorrect ? (
                              <span
                                className={`inline-flex items-center gap-0.5 font-bold text-[#007832] bg-emerald-50 border border-emerald-300 rounded ${
                                  isUltraCompact ? 'px-1 py-[1px] text-[7.5px]' : 'px-1.5 py-0.5 text-[8px]'
                                }`}
                              >
                                <CheckCircle2 className="w-2.5 h-2.5 text-[#39A900] inline shrink-0" />
                                Aprobado
                              </span>
                            ) : (
                              <span
                                className={`inline-flex items-center gap-0.5 font-bold text-rose-700 bg-rose-50 border border-rose-300 rounded ${
                                  isUltraCompact ? 'px-1 py-[1px] text-[7.5px]' : 'px-1.5 py-0.5 text-[8px]'
                                }`}
                              >
                                <XCircle className="w-2.5 h-2.5 text-rose-600 inline shrink-0" />
                                No Aprobado
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 5. FIRMAS DE RESPONSABILIDAD Y VALIDACIÓN CRIPTOGRÁFICA */}
            <div className={`border-t border-slate-300 ${isUltraCompact ? 'pt-1.5' : 'pt-2'}`}>
              <div className="grid grid-cols-3 gap-4 text-center items-end">
                {/* Instructor */}
                <div className="px-2">
                  <div
                    className={`border-b border-slate-400 flex items-center justify-center italic text-slate-600 font-serif ${
                      isUltraCompact ? 'h-7 text-[10px]' : 'h-8 text-[10.5px]'
                    }`}
                  >
                    Equipo Ejecutor SENA
                  </div>
                  <div className="text-[8.5px] font-bold text-slate-900 mt-0.5">
                    Instructor Técnico SENA
                  </div>
                  <div className="text-[7.5px] text-slate-500">
                    Gestión Empresarial · FPI
                  </div>
                </div>

                {/* Sello y Validación */}
                <div className="flex flex-col items-center justify-center p-1 rounded border border-slate-200 bg-slate-50">
                  <div className="text-[7.5px] font-bold text-[#007832] uppercase tracking-wider">
                    Certificación Digital SENA
                  </div>
                  <div className="text-[7px] font-mono text-slate-500 mt-0.5">
                    ID: {result.certificateId}
                  </div>
                  <div className="text-[7px] text-slate-400">
                    Autenticidad Verificada
                  </div>
                </div>

                {/* Aprendiz */}
                <div className="px-2">
                  <div
                    className={`border-b border-slate-400 flex items-center justify-center italic text-slate-700 font-serif ${
                      isUltraCompact ? 'h-7 text-[10px]' : 'h-8 text-[10.5px]'
                    }`}
                  >
                    {result.apprentice.fullName}
                  </div>
                  <div className="text-[8.5px] font-bold text-slate-900 mt-0.5">
                    Firma del Aprendiz
                  </div>
                  <div className="text-[7.5px] text-slate-500 font-mono">
                    {result.apprentice.docType}: {result.apprentice.docNumber}
                  </div>
                </div>
              </div>

              <div className="mt-1.5 text-center text-[7px] text-slate-400">
                Servicio Nacional de Aprendizaje SENA · Documento oficial con valor probatorio en el Sistema de Gestión de Formación Profesional Integral · Tamaño Carta (8.5&quot; × 11&quot;).
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls Toolbar - Positioned at the BOTTOM of the document */}
        <div className="no-print sticky bottom-0 z-20 flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 bg-slate-900 text-white border-t border-slate-800 shrink-0">
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
              <Award className="w-4.5 h-4.5 text-[#39A900]" />
              <span className="font-semibold text-slate-200">Constancia Oficial SENA · Tamaño Carta</span>
            </div>
            {exportError && (
              <span className="text-[11px] text-rose-300 font-medium">{exportError}</span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={onClose}
              className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white flex items-center gap-1.5 transition-all border border-slate-700 cursor-pointer"
              aria-label="Cerrar constancia"
              title="Cerrar constancia"
            >
              <X className="w-4 h-4" />
              <span>Cerrar</span>
            </button>
            <button
              onClick={handleDownloadPdf}
              disabled={isExportingPdf || isExportingPng || isPreparingImagePrint}
              className="px-4 py-2 text-xs font-bold rounded-xl bg-[#39A900] hover:bg-[#007832] disabled:opacity-60 disabled:cursor-wait text-white flex items-center gap-1.5 transition-all shadow-md hover:scale-[1.02] cursor-pointer"
              title="Descargar constancia en archivo PDF tamaño carta"
            >
              {isExportingPdf ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>{isExportingPdf ? 'Generando PDF...' : 'Descargar PDF'}</span>
            </button>
            <button
              onClick={handleDownloadPng}
              disabled={isExportingPdf || isExportingPng || isPreparingImagePrint}
              className="px-3.5 py-2 text-xs font-bold rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-60 disabled:cursor-wait text-slate-100 flex items-center gap-1.5 transition-all border border-slate-600 cursor-pointer"
              title="Descargar constancia como imagen PNG tamaño carta"
            >
              {isExportingPng ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <ImageIcon className="w-4 h-4 text-[#39A900]" />
              )}
              <span>{isExportingPng ? 'Guardando...' : 'Imagen PNG'}</span>
            </button>
            <button
              onClick={handlePrintAsLetterImage}
              disabled={isExportingPdf || isExportingPng || isPreparingImagePrint}
              className="px-4 py-2 text-xs font-bold rounded-xl bg-[#00324D] hover:bg-[#00486e] disabled:opacity-60 disabled:cursor-wait text-white flex items-center gap-1.5 transition-all border border-slate-600 shadow-md hover:scale-[1.02] cursor-pointer"
              title="Imprimir constancia como imagen en tamaño carta"
            >
              {isPreparingImagePrint ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Printer className="w-4 h-4 text-[#39A900]" />
              )}
              <span>{isPreparingImagePrint ? 'Preparando...' : 'Imprimir Imagen Carta'}</span>
            </button>
          </div>
        </div>

        {/* Dedicated Print-Only Letter Image Layer (active when user clicks "Imprimir Imagen Carta") */}
        {printImageUrl && (
          <figure className="hidden print:flex print:items-center print:justify-center print:w-full print:bg-white m-0 p-0">
            <img
              ref={printImgRef}
              src={printImageUrl}
              alt={`Constancia ${result.certificateId} en tamaño carta`}
              className="w-full h-auto max-h-[268mm] object-contain mx-auto block"
            />
          </figure>
        )}

      </div>
    </div>
  );
};
