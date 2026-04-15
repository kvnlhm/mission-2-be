import express from 'express';

import { getKelas, getKelasById, createKelas, updateKelas, deleteKelas } from './database.js';

const app = express();

app.use(express.json());

app.get('/kelas', async (req, res) => {
    const kelas = await getKelas();
    if (kelas) {
        res.send(kelas);
    } else {
        res.status(404).send({ message: 'No kelas found' });
    }
});

app.get('/kelas/:id', async (req, res) => {
    const kelas = await getKelasById(req.params.id);
    if (kelas && kelas.length > 0) {
        res.send(kelas);
    } else {
        res.status(404).send({ message: 'Kelas not found' });
    }
});

app.post('/kelas', async (req, res) => {
    try {
        const kelas = await createKelas(req.body);
        if (kelas) {
            res.status(201).send(kelas);
        } else {
            res.status(400).send({ message: 'Failed to create kelas' });
        }
    } catch (error) {
        res.status(400).send({ message: 'Failed to create kelas', error: error.message });
    }
});

app.patch('/kelas/:id', async (req, res) => {
    try {
        const kelas = await updateKelas(req.params.id, req.body);
        if (kelas && kelas.length > 0) {
            res.send(kelas);
        } else {
            res.status(404).send({ message: 'Kelas not found' });
        }
    } catch (error) {
        res.status(400).send({ message: 'Failed to update kelas', error: error.message });
    }
});

app.delete('/kelas/:id', async (req, res) => {
    const success = await deleteKelas(req.params.id);
    if (success) {
        res.status(200).send({ message: 'Kelas deleted successfully' });
    } else {
        res.status(404).send({ message: 'Kelas not found' });
    }
});

app.use((err, req, res, next) => {
    console.log(err.stack);
    res.status(500).send('Internal Server Error');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
