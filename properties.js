const express = require('express');
const router = express.Router();
const Property = require('../models/Property');

// GET همه املاک
router.get('/', async (req, res) => {
    try {
        const list = await Property.find().sort({ createdAt: -1 });
        res.json(list);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET یک ملک
router.get('/:id', async (req, res) => {
    try {
        const p = await Property.findById(req.params.id);
        if (!p) return res.status(404).json({ error: 'یافت نشد' });
        res.json(p);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST ثبت ملک جدید
router.post('/', async (req, res) => {
    try {
        const { title, city, type, price, rooms, area, image, desc, owner, ownerType } = req.body;

        // اعتبارسنجی ساده
        if (!title || !city || !type || !price || !owner) {
            return res.status(400).json({ error: 'فیلدهای الزامی ناقص است' });
        }

        const badge = type === 'buy' ? 'فروش' : 'اجاره';

        const newProp = await Property.create({
            title, city, type, price,
            rooms: Number(rooms),
            area: Number(area),
            image: image || '',
            desc: desc || '',
            badge,
            owner, ownerType
        });

        res.status(201).json(newProp);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT ویرایش ملک (فقط صاحب آگهی)
router.put('/:id', async (req, res) => {
    try {
        const { owner, ...updates } = req.body;
        const p = await Property.findById(req.params.id);
        if (!p) return res.status(404).json({ error: 'یافت نشد' });

        // چک مالکیت
        if (p.owner !== owner) {
            return res.status(403).json({ error: 'شما صاحب این آگهی نیستید' });
        }

        Object.assign(p, updates);
        if (updates.type) {
            p.badge = updates.type === 'buy' ? 'فروش' : 'اجاره';
        }
        await p.save();

        res.json(p);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE حذف ملک (فقط صاحب آگهی)
router.delete('/:id', async (req, res) => {
    try {
        const { owner } = req.body;
        const p = await Property.findById(req.params.id);
        if (!p) return res.status(404).json({ error: 'یافت نشد' });

        if (p.owner !== owner) {
            return res.status(403).json({ error: 'شما صاحب این آگهی نیستید' });
        }

        await p.deleteOne();
        res.json({ message: 'حذف شد' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;