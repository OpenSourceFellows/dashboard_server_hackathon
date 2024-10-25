import express from 'express';

const controller = express.Router();

controller.get('/', (_req, res) => {
  return res.status(200).json({ status: 'yeah boi' }).end();
});

export default controller;
