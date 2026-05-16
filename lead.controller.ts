import { Request, Response } from "express";
import Lead from "../models/Lead";

export const getLeads = async (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  const limit = 10;
  const skip = (page - 1) * limit;

  const search = req.query.search || "";
  const status = req.query.status;
  const source = req.query.source;

  const filter: any = {};

  if (status) filter.status = status;
  if (source) filter.source = source;

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } }
    ];
  }

  const leads = await Lead.find(filter).skip(skip).limit(limit);

  const total = await Lead.countDocuments(filter);

  res.json({
    data: leads,
    total,
    page,
    totalPages: Math.ceil(total / limit)
  });
};

export const createLead = async (req: Request, res: Response) => {
  const lead = await Lead.create(req.body);
  res.status(201).json(lead);
};