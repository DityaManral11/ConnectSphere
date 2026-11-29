
import express from "express";
import { ObjectId } from "mongodb";
import { getDB } from "../config/db.js";
import authenticateToken from "../middleware/auth.js";

const router = express.Router();

router.use(authenticateToken);

// CREATE NOTE
router.post("/", async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        const db = getDB();

        const note = {
            title: title.trim(),
            content: content.trim(),
            owner: req.user.userId,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        const result = await db.collection("notes").insertOne(note);

        res.status(201).json({
            message: "Note created successfully",
            noteId: result.insertedId
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// READ NOTES
router.get("/", async (req, res) => {
    try {
        const db = getDB();

        const notes = await db.collection("notes")
            .find({ owner: req.user.userId })
            .sort({ createdAt: -1 })
            .toArray();

        res.status(200).json({
            message: "Notes fetched successfully",
            notes
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE NOTE
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid note ID" });
        }

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        const db = getDB();

        const result = await db.collection("notes").updateOne(
            {
                _id: new ObjectId(id),
                owner: req.user.userId
            },
            {
                $set: {
                    title: title.trim(),
                    content: content.trim(),
                    updatedAt: new Date()
                }
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json({ message: "Note updated successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE NOTE
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid note ID" });
        }

        const db = getDB();

        const result = await db.collection("notes").deleteOne({
            _id: new ObjectId(id),
            owner: req.user.userId
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json({ message: "Note deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
