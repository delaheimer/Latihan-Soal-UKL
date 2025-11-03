import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Format tanggal ke YYYY-MM-DD
const formatDate = (date) => date.toISOString().split("T")[0];

// Format waktu ke HH:MM:SS
const formatTime = (date) => date.toTimeString().split(" ")[0];

export const createAttendance = async (req, res) => {
  try {
    const { userId, date, time, status } = req.body;

    // Validasi input
    if (!userId || !date || !time || !status) {
      return res.status(400).json({
        status: "error",
        message: "Semua field (userId, date, time, status) harus diisi",
      });
    }

    // Simpan ke database
    const attendance = await prisma.Attendance.create({
      data: {
        userId: Number(userId),
        date: new Date(date),
        time,
        status,
      },
    });

    // Output sesuai format di gambar
    res.status(201).json({
      status: "success",
      message: "Presensi berhasil dicatat",
      data: {
        attendance_id: attendance.id,
        userId: attendance.userId,
        date: formatDate(attendance.date),
        time: attendance.time,
        status: attendance.status,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan saat mencatat presensi",
      error: error.message,
    });
  }
};


export const getAttendanceHistory = async (req, res) => {
  try {
    const { userId } = req.params;

    const history = await prisma.Attendance.findMany({
      where: {
        userId: Number(userId),
      },
      orderBy: {
        date: "desc",
      },
    });

    // Jika belum ada data
    if (history.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "Belum ada data presensi untuk pengguna ini",
      });
    }

    // Ubah format data sesuai contoh
    const formatted = history.map((a) => ({
      attendance_id: a.id,
      date: formatDate(a.date),
      time: a.time,
      status: a.status,
    }));

    res.status(200).json({
      status: "success",
      data: formatted,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan saat mengambil riwayat presensi",
      error: error.message,
    });
  }
};


