import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  CREW_NOTES,
  DAYS,
  PRODUCTION_INFO,
  SCENES,
  type SceneItem,
  type SetType,
} from '../data/shotData';

function sanitizePdfText(text: string): string {
  return text
    .replace(/→/g, '->')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/—/g, '-');
}

function renderFloorplanToDataUrl(
  scene: SceneItem,
  includeLightingSound: boolean
): string {
  const scale = 3;
  const width = 320;
  const height = 200;
  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;

  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.scale(scale, scale);

  const colors = {
    bg: '#f8fafc',
    surface: '#cbd5e1',
    struct: '#64748b',
    warm: '#fef3c7',
    text: '#0f172a',
    cam: '#d97706',
    border: '#cbd5e1',
  };

  const drawText = (
    text: string,
    x: number,
    y: number,
    opts?: {
      size?: number;
      color?: string;
      align?: CanvasTextAlign;
      bold?: boolean;
      halo?: boolean;
    }
  ) => {
    const size = opts?.size ?? 8.5;
    const align = opts?.align ?? 'left';
    const bold = opts?.bold ? '700 ' : '500 ';
    ctx.font = `${bold}${size}px system-ui, -apple-system, sans-serif`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    if (opts?.halo) {
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = colors.bg;
      ctx.lineJoin = 'round';
      ctx.strokeText(text, x, y);
    }
    ctx.fillStyle = opts?.color ?? colors.text;
    ctx.fillText(text, x, y);
  };

  const drawRoundedRect = (
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    fill?: string,
    stroke?: string,
    lineWidth = 1
  ) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  };

  // Backdrop
  const drawBackdrop = (set: SetType) => {
    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, width, height);

    if (set === 'street') {
      ctx.fillStyle = colors.surface;
      ctx.fillRect(0, 70, 320, 70);
      [30, 90, 150, 210, 270].forEach((x) => {
        ctx.beginPath();
        ctx.arc(x, 62, 14, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 184, 28, 0.24)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, 62, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#f5b81c';
        ctx.fill();
      });
      drawRoundedRect(262, 8, 52, 34, 3, colors.struct);
      drawText('Stasiun Tugu', 288, 25, {
        size: 8,
        color: '#ffffff',
        align: 'center',
        bold: true,
      });
      drawText('trotoar Malioboro', 10, 160, { size: 8.5, color: colors.struct });
    } else if (set === 'terrace') {
      ctx.fillStyle = colors.struct;
      ctx.fillRect(0, 0, 320, 55);
      ctx.fillStyle = colors.surface;
      ctx.fillRect(140, 10, 40, 45);
      drawText('pintu', 160, 33, { size: 8.5, align: 'center' });
      drawRoundedRect(95, 90, 130, 30, 4, colors.surface);
      drawText('bangku teras', 160, 146, {
        size: 8.5,
        color: colors.struct,
        align: 'center',
      });
    } else if (set === 'cafe') {
      ctx.strokeStyle = colors.struct;
      ctx.lineWidth = 3;
      ctx.strokeRect(2, 2, 316, 196);
      drawRoundedRect(215, 8, 95, 22, 2, colors.surface);
      drawText('counter', 262, 19, { size: 8.5, align: 'center' });
      drawRoundedRect(20, 140, 50, 16, 2, colors.surface);
      drawText('reservasi', 45, 148, { size: 8, align: 'center' });
      ctx.fillStyle = '#c2410c';
      ctx.fillRect(20, 195, 50, 5);
      drawText('pintu', 45, 187, { size: 8, align: 'center' });
      ctx.beginPath();
      ctx.arc(215, 100, 20, 0, Math.PI * 2);
      ctx.fillStyle = colors.surface;
      ctx.fill();
      drawText('meja Naya', 215, 131, {
        size: 8,
        color: colors.struct,
        align: 'center',
      });
      [70, 130].forEach((cy) => {
        ctx.beginPath();
        ctx.arc(110, cy, 14, 0, Math.PI * 2);
        ctx.fillStyle = colors.surface;
        ctx.fill();
      });
      ctx.fillStyle = '#f5b81c';
      ctx.fillRect(2, 60, 4, 80);
      drawText('jendela', 12, 102, { size: 8, color: colors.struct });
    } else if (set === 'out') {
      ctx.fillStyle = colors.struct;
      ctx.fillRect(0, 0, 320, 50);
      drawRoundedRect(40, 10, 110, 34, 3, colors.warm);
      drawText('kafe + lampu gantung', 95, 27, { size: 8.5, align: 'center' });
      ctx.fillStyle = colors.surface;
      ctx.fillRect(0, 50, 320, 40);
      drawText('trotoar', 10, 70, { size: 8.5 });
      drawText('jalan', 10, 185, { size: 8.5, color: colors.struct });
    } else if (set === 'car') {
      drawRoundedRect(60, 30, 200, 140, 26, colors.surface, colors.struct, 3);
      drawRoundedRect(95, 55, 30, 35, 6, colors.struct);
      drawRoundedRect(195, 55, 30, 35, 6, colors.struct);
      drawRoundedRect(95, 110, 130, 30, 6, colors.struct);
      drawText('kabin SUV (kaca naik)', 160, 156, {
        size: 8.5,
        align: 'center',
      });
    }
  };

  drawBackdrop(scene.set);

  // Camera FOV cones
  scene.cameras.forEach((cam) => {
    const angle = Math.atan2(cam.ty - cam.y, cam.tx - cam.x);
    const dist = Math.min(Math.hypot(cam.tx - cam.x, cam.ty - cam.y) + 14, 130);
    const spread = (17 * Math.PI) / 180;
    ctx.beginPath();
    ctx.moveTo(cam.x, cam.y);
    ctx.lineTo(
      cam.x + dist * Math.cos(angle - spread),
      cam.y + dist * Math.sin(angle - spread)
    );
    ctx.lineTo(
      cam.x + dist * Math.cos(angle + spread),
      cam.y + dist * Math.sin(angle + spread)
    );
    ctx.closePath();
    ctx.fillStyle = 'rgba(217, 119, 6, 0.16)';
    ctx.fill();
  });

  // Lighting & Boom markers (when enabled)
  if (includeLightingSound) {
    const coreTalents = scene.talents.filter(
      (t) => !/Figuran|SUV|Delman/.test(t.name)
    );
    const cx = coreTalents.length
      ? coreTalents.reduce((s, t) => s + t.x, 0) / coreTalents.length
      : scene.cameras[0].tx;
    const cy = coreTalents.length
      ? coreTalents.reduce((s, t) => s + t.y, 0) / coreTalents.length
      : scene.cameras[0].ty;

    let vx = scene.cameras[0].x - cx;
    let vy = scene.cameras[0].y - cy;
    const d0 = Math.hypot(vx, vy) || 1;
    vx /= d0;
    vy /= d0;

    const at = (deg: number, r: number): [number, number] => {
      const rad = (deg * Math.PI) / 180;
      const rx = vx * Math.cos(rad) - vy * Math.sin(rad);
      const ry = vx * Math.sin(rad) + vy * Math.cos(rad);
      return [
        Math.max(18, Math.min(302, cx + rx * r)),
        Math.max(18, Math.min(182, cy + ry * r)),
      ];
    };

    const lights = [
      { label: 'Key', pos: at(60, 64), alpha: 1 },
      { label: 'Fill', pos: at(-62, 68), alpha: 0.7 },
    ];
    lights.forEach((l) => {
      ctx.save();
      ctx.globalAlpha = l.alpha;
      ctx.beginPath();
      ctx.arc(l.pos[0], l.pos[1], 8, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(234, 179, 8, 0.25)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(l.pos[0], l.pos[1], 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#eab308';
      ctx.fill();
      drawText(l.label, l.pos[0], l.pos[1] - 9, {
        size: 7.5,
        align: 'center',
        bold: true,
        halo: true,
      });
      ctx.restore();
    });

    const boom = at(-30, 42);
    drawRoundedRect(boom[0] - 5, boom[1] - 3, 10, 6, 2, '#0ea5e9', colors.bg, 1);
    drawText('Boom', boom[0], boom[1] - 8, {
      size: 7.5,
      align: 'center',
      bold: true,
      halo: true,
    });
  }

  // Talents
  scene.talents.forEach((t) => {
    ctx.beginPath();
    ctx.arc(t.x, t.y, 7, 0, Math.PI * 2);
    ctx.fillStyle = t.color;
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = colors.bg;
    ctx.stroke();

    drawText(t.name, t.x, t.y - 11, {
      size: 8,
      align: 'center',
      bold: true,
      halo: true,
    });
  });

  // Camera icons
  scene.cameras.forEach((cam, idx) => {
    const camNum = idx + 1;
    const angle = Math.atan2(cam.ty - cam.y, cam.tx - cam.x);

    ctx.save();
    ctx.translate(cam.x, cam.y);
    ctx.rotate(angle);
    drawRoundedRect(-9, -6, 13, 12, 2, colors.cam);
    drawRoundedRect(-6, -9, 6, 3, 1, colors.cam);
    ctx.beginPath();
    ctx.moveTo(4, -4);
    ctx.lineTo(11, -7);
    ctx.lineTo(11, 7);
    ctx.lineTo(4, 4);
    ctx.closePath();
    ctx.fillStyle = colors.cam;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-3, 0, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();

    const labelY = cam.y > 170 ? cam.y - 14 : cam.y + 18;
    drawText(String(camNum), cam.x, labelY, {
      size: 9.5,
      color: colors.cam,
      align: 'center',
      bold: true,
      halo: true,
    });
  });

  // Border frame
  ctx.strokeStyle = colors.border;
  ctx.lineWidth = 1;
  ctx.strokeRect(0.5, 0.5, width - 1, height - 1);

  return canvas.toDataURL('image/png');
}

export interface ExportPdfOptions {
  dayFilter?: 0 | 1 | 2 | 3;
  includeLightingSound?: boolean;
}

export function downloadShotDesignerPdf(options?: ExportPdfOptions): void {
  const dayFilter = options?.dayFilter ?? 0;
  const includeLightingSound = options?.includeLightingSound ?? true;

  const scenesToExport =
    dayFilter === 0 ? SCENES : SCENES.filter((s) => s.day === dayFilter);

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  // Document Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(15, 23, 42);
  doc.text(
    sanitizePdfText(`SHOT DESIGNER: "${PRODUCTION_INFO.title}"`),
    margin,
    y
  );
  y += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  const totalShots = scenesToExport.reduce((acc, s) => acc + s.shots.length, 0);
  const scopeLabel = dayFilter === 0 ? 'Semua Hari (Lengkap)' : DAYS[dayFilter];
  doc.text(
    sanitizePdfText(
      `${PRODUCTION_INFO.genre} · ${PRODUCTION_INFO.duration} · ${scopeLabel} · ${scenesToExport.length} Scene · ${totalShots} Shot`
    ),
    margin,
    y
  );
  y += 5;

  const crewLine = PRODUCTION_INFO.crew
    .map((c) => `${c.role}: ${c.name}`)
    .join(' · ');
  const crewLines = doc.splitTextToSize(sanitizePdfText(crewLine), contentWidth);
  doc.text(crewLines, margin, y);
  y += crewLines.length * 4.5 + 2;

  // Legend / Guide summary box
  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(margin, y, contentWidth, 14, 2, 2, 'FD');
  doc.setFontSize(8);
  doc.setTextColor(51, 65, 85);
  const guideText = sanitizePdfText(
    'Acuan utama: Shooting Schedule (nomor scene, hari, lokasi, karakter). Kolom "SB" merujuk kode Storyboard. Angka pada kolom Setup = nomor posisi kamera pada denah. Warna talent: Oranye (Niko), Biru (Naya), Hijau (Rania/Reza), Abu (Figuran/Properti).'
  );
  const wrappedGuide = doc.splitTextToSize(guideText, contentWidth - 6);
  doc.text(wrappedGuide, margin + 3, y + 4.8);
  y += 19;

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 16) {
      doc.addPage();
      y = 16;
    }
  };

  let currentDay: 0 | 1 | 2 | 3 = 0;

  scenesToExport.forEach((scene) => {
    // Day Section Banner
    if (scene.day !== currentDay) {
      currentDay = scene.day;
      ensureSpace(16);
      doc.setFillColor(180, 83, 9); // Amber 700
      doc.roundedRect(margin, y, contentWidth, 8, 1.5, 1.5, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(255, 255, 255);
      doc.text(sanitizePdfText(DAYS[scene.day]), margin + 3.5, y + 5.4);
      y += 12;
    }

    // Scene block requires header + floorplan/notes (~62mm)
    ensureSpace(64);

    // Scene Title Bar
    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(241, 245, 249);
    doc.roundedRect(margin, y, contentWidth, 12, 1.5, 1.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(
      sanitizePdfText(
        `Scene ${scene.number}  |  ${scene.ie}/${scene.dn} · ${scene.location}`
      ),
      margin + 3,
      y + 5
    );

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(
      sanitizePdfText(
        `Karakter: ${scene.characters} · ${scene.cameras.length} setup kamera · ${scene.shots.length} shot`
      ),
      margin + 3,
      y + 9.6
    );
    y += 15;

    // 2-column visual row: Floorplan image (left) + Notes & Lighting/Sound (right)
    const imgW = 76;
    const imgH = 47.5; // 320:200 aspect ratio
    const imgData = renderFloorplanToDataUrl(scene, includeLightingSound);
    if (imgData) {
      doc.addImage(imgData, 'PNG', margin, y, imgW, imgH);
    }

    const notesX = margin + imgW + 5;
    const notesW = contentWidth - imgW - 5;
    let noteY = y + 3;

    const crewNote = CREW_NOTES[scene.set];

    const addNoteBlock = (label: string, text: string) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(15, 23, 42);
      doc.text(sanitizePdfText(label), notesX, noteY);
      noteY += 3.6;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(51, 65, 85);
      const lines = doc.splitTextToSize(sanitizePdfText(text), notesW);
      doc.text(lines, notesX, noteY);
      noteY += lines.length * 3.5 + 2.5;
    };

    if (scene.note) {
      addNoteBlock('Catatan Jadwal:', scene.note);
    }
    if (scene.sbNote) {
      addNoteBlock('Referensi Storyboard:', scene.sbNote);
    }
    if (includeLightingSound) {
      addNoteBlock('Lighting:', crewNote.lighting);
      addNoteBlock('Sound:', crewNote.sound);
    }

    y += Math.max(imgH, noteY - y) + 4;

    // Shot List Table
    autoTable(doc, {
      startY: y,
      margin: { left: margin, right: margin },
      theme: 'grid',
      headStyles: {
        fillColor: [30, 41, 59],
        textColor: [255, 255, 255],
        fontSize: 8,
        fontStyle: 'bold',
        cellPadding: 2.2,
      },
      bodyStyles: {
        fontSize: 8,
        textColor: [30, 41, 59],
        cellPadding: 2.2,
        valign: 'top',
        lineColor: [226, 232, 240],
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252],
      },
      columnStyles: {
        0: { cellWidth: 9, halign: 'center', fontStyle: 'bold' },
        1: { cellWidth: 34 },
        2: { cellWidth: 'auto' },
        3: { cellWidth: 16, halign: 'center' },
      },
      head: [['#', 'Ukuran & Setup', 'Deskripsi Aksi & Audio', 'SB']],
      body: scene.shots.map((shot, idx) => [
        String(idx + 1),
        sanitizePdfText(`${shot.shotSize}\n(Setup ${shot.setupRef})`),
        sanitizePdfText(shot.description),
        sanitizePdfText(shot.sbRef || '-'),
      ]),
      didDrawPage: (data) => {
        // Keep y synced after table pagination
        if (data.cursor) {
          y = data.cursor.y;
        }
      },
    });

    const finalY = (doc as unknown as { lastAutoTable?: { finalY: number } })
      .lastAutoTable?.finalY;
    y = (finalY ?? y) + 8;
  });

  // Page footer numbers on all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(
      sanitizePdfText('Shot Designer: "EKSPEKTASI" - Dokumen Produksi Offline'),
      margin,
      pageHeight - 8
    );
    doc.text(
      `Halaman ${i} dari ${totalPages}`,
      pageWidth - margin,
      pageHeight - 8,
      { align: 'right' }
    );
  }

  const suffix = dayFilter === 0 ? 'Lengkap' : `Day-${dayFilter}`;
  doc.save(`Shot-Designer-EKSPEKTASI-${suffix}.pdf`);
}
