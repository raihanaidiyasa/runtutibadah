import { z } from "zod";

export const rujukanSchema = z.object({
  sumber: z.string().min(1),
  keterangan: z.string().min(1),
  url: z.url().optional(),
});

export const dalilSchema = z.object({
  jenis: z.enum(["quran", "hadis", "kitab"]),
  rujukan: z.string().min(1),
  arab: z.string().optional(),
  terjemah: z.string().min(1),
  derajat: z.string().optional(),
  verifikasi: z.enum(["terverifikasi", "perlu-verifikasi"]),
});

export const bacaanSchema = z.object({
  judul: z.string().min(1),
  arab: z.string().min(1).optional(),
  latin: z.string().min(1),
  arti: z.string().min(1),
});

export const langkahSchema = z.object({
  judul: z.string().min(1),
  uraian: z.string().min(1),
  bacaan: bacaanSchema.optional(),
  rukun: z.boolean().default(false),
});

export const kuisSchema = z
  .object({
    tanya: z.string().min(1),
    pilihan: z.array(z.string().min(1)).min(2),
    benar: z.number().int().nonnegative(),
    pembahasan: z.string().min(1),
  })
  .refine((k) => k.benar < k.pilihan.length, { message: "indeks `benar` di luar rentang `pilihan`" });

export const topikSchema = z.object({
  materi: z.string().min(1),
  slug: z.string().min(1),
  judul: z.string().min(1),
  deskripsi: z.string().min(50).max(170),
  jawabanSingkat: z.string().min(1),
  status: z.enum(["draf", "ditinjau"]),
  diperbarui: z.iso.date(),
  rujukan: z.array(rujukanSchema).min(1),
  dalil: z.array(dalilSchema).default([]),
  langkah: z.array(langkahSchema).default([]),
  checklist: z.array(z.object({ judul: z.string().min(1), items: z.array(z.string().min(1)).min(1) })).default([]),
  kuis: z.array(kuisSchema).default([]),
  terkait: z.array(z.object({ materi: z.string(), slug: z.string() })).max(4).default([]),
});

export type Topik = z.infer<typeof topikSchema>;
export type TopikInput = z.input<typeof topikSchema>;
export type Dalil = z.infer<typeof dalilSchema>;
export type Bacaan = z.infer<typeof bacaanSchema>;
export type Langkah = z.infer<typeof langkahSchema>;
