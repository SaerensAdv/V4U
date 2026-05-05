import { Router, type IRouter } from "express";
import { db, bevestigingenTable } from "@workspace/db";
import { desc, eq } from "drizzle-orm";
import {
  CreateBevestigingBody as CreateBevestigingBodySchema,
} from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/adminAuth";

const router: IRouter = Router();

router.post("/", async (req, res) => {
  const parsed = CreateBevestigingBodySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      code: "invalid_body",
      message: "Ongeldige inzending",
      details: parsed.error.issues,
    });
    return;
  }

  const body = parsed.data;

  try {
    const [row] = await db
      .insert(bevestigingenTable)
      .values({
        naam: body.naam ?? null,
        functie: body.functie ?? null,
        email: body.email ?? null,
        filledQuestions: body.filledQuestions,
        totalQuestions: body.totalQuestions,
        answers: body.answers,
      })
      .returning({
        id: bevestigingenTable.id,
        submittedAt: bevestigingenTable.submittedAt,
      });

    res.status(201).json({
      id: row.id,
      submittedAt: row.submittedAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "failed to insert bevestiging");
    res
      .status(500)
      .json({ code: "db_error", message: "Kon inzending niet opslaan" });
  }
});

router.get("/", requireAdmin, async (req, res) => {
  try {
    const rows = await db
      .select({
        id: bevestigingenTable.id,
        naam: bevestigingenTable.naam,
        functie: bevestigingenTable.functie,
        email: bevestigingenTable.email,
        filledQuestions: bevestigingenTable.filledQuestions,
        totalQuestions: bevestigingenTable.totalQuestions,
        submittedAt: bevestigingenTable.submittedAt,
      })
      .from(bevestigingenTable)
      .orderBy(desc(bevestigingenTable.submittedAt));

    res.json(
      rows.map((r) => ({
        ...r,
        submittedAt: r.submittedAt.toISOString(),
      })),
    );
  } catch (err) {
    req.log.error({ err }, "failed to list bevestigingen");
    res
      .status(500)
      .json({ code: "db_error", message: "Kon inzendingen niet ophalen" });
  }
});

router.get("/:id", requireAdmin, async (req, res) => {
  const idParam = req.params.id;
  const id = Number.parseInt(Array.isArray(idParam) ? idParam[0] : idParam, 10);
  if (Number.isNaN(id)) {
    res.status(400).json({ code: "invalid_id", message: "Ongeldig id" });
    return;
  }

  try {
    const [row] = await db
      .select()
      .from(bevestigingenTable)
      .where(eq(bevestigingenTable.id, id))
      .limit(1);

    if (!row) {
      res
        .status(404)
        .json({ code: "not_found", message: "Inzending niet gevonden" });
      return;
    }

    res.json({
      ...row,
      submittedAt: row.submittedAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err, id }, "failed to fetch bevestiging");
    res
      .status(500)
      .json({ code: "db_error", message: "Kon inzending niet ophalen" });
  }
});

router.delete("/:id", requireAdmin, async (req, res) => {
  const idParam = req.params.id;
  const id = Number.parseInt(Array.isArray(idParam) ? idParam[0] : idParam, 10);
  if (Number.isNaN(id)) {
    res.status(400).json({ code: "invalid_id", message: "Ongeldig id" });
    return;
  }

  try {
    const result = await db
      .delete(bevestigingenTable)
      .where(eq(bevestigingenTable.id, id))
      .returning({ id: bevestigingenTable.id });

    if (result.length === 0) {
      res
        .status(404)
        .json({ code: "not_found", message: "Inzending niet gevonden" });
      return;
    }

    res.status(204).end();
  } catch (err) {
    req.log.error({ err, id }, "failed to delete bevestiging");
    res
      .status(500)
      .json({ code: "db_error", message: "Kon inzending niet verwijderen" });
  }
});

export default router;
