import { PrismaClient } from '@prisma/client'
import md5 from 'md5'

const prisma = new PrismaClient()

export const getUserbyId = async (req, res) => {
    try {
        const result = await prisma.User.findUnique({
            where: {
                id : Number(req.params.id)
            }
        })
        if (!result) {
                return res.status(404).json({msg : "Id user tidak ditemukan!"})
        }
        res.status(200).json(
             {
                message : "Ini adalah data dengan id user " + req.params.id,
                data : result
            }
        )
    } catch (error) {
        res.json({
            message : 'Error',
            error
        })
    }
}

export const addUser = async (req, res) => {
    try {
        const { name, username, password, kelas, role} = req.body
        const result = await prisma.User.create({
            data : {
                name,
                username,
                password : md5(password),
                kelas,
                role
            }
        })
        res.status(200).json({
            message : 'Data user berhasil ditambahkan!',
            data : result
        })
    } catch (error) {
        res.json({
            message : 'Error',
            error
        })
        console.log(error)
    }
}

export const editUser = async (req, res) => {
  try {
    const { name, username, password, kelas, role } = req.body;
    const result = await prisma.User.update({
      where: {
        id: Number(req.params.id) // sesuaikan dgn param di route
      },
      data: {
        name,
        username,
        password: md5(password),
        kelas,
        role
      }
    });

    res.status(200).json({
      status: "success",
      message: "Pengguna berhasil diubah",
      data: {
        id: result.id,
        name: result.name,
        username: result.username, 
        kelas: result.kelas,
        role: result.role
      }
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan saat mengubah pengguna",
      error: error.message
    });
    console.log(error);
  }
};
