/*
 * NOMOR KOMODITAS LAMPIRAN PERMENPERIN 32/2024
 * ------------------------------------------------------------
 * D.permNo[idProduk] = [[nomor, nama komoditas di lampiran], ...]
 * Nomor = kelompok turunan (I sampai V) + urutan baris di lampiran.
 * Produk yang tidak punya baris sendiri di lampiran tidak dicantumkan.
 */
(function () {
  "use strict";
  const D = window.FAME_DATA;
  const P = {
    cpo: [["I.01", "Minyak Sawit (CPO)"]], pk: [["I.02", "Inti Sawit (PK)"]], "pks-shell": [["I.03", "Cangkang Kernel"]],
    efb: [["I.04", "Tandan Kosong"]], "pome-oil": [["I.05", "POME Oil"]], "fiber-frond": [["I.06", "Serat dan Pelepah"]],
    hapor: [["I.07", "High Acid Palm Oil"]], "efb-oil": [["I.08", "Minyak Tandan Kosong"]], ivo: [["I.09", "Minyak Nabati Industri (IVO)"]],
    ilo: [["I.10", "Minyak Laurik"]], uco: [["I.11", "Minyak Jelantah (UCO)"]], pmo: [["I.12", "Minyak Daging Buah"]],
    rpo: [["I.13", "Minyak Sawit Merah (RPO)"]], glucose: [["I.14", "Concentrated Glucose"]], xylose: [["I.15", "Concentrated Xylose"]],
    lignin: [["I.16", "Concentrated Lignin"]],
    cpko: [["II.01", "Minyak Inti (CPKO)"]], pke: [["II.02", "Bungkil Inti Sawit"]], pkm: [["II.02", "Bungkil Inti Sawit"]],
    "crude-olein": [["II.03", "Crude Palm Olein"]], "crude-stearin": [["II.04", "Crude Palm Stearin"]],
    "crude-pk-olein": [["II.05", "Crude Palm Kernel Olein"]], "crude-pk-stearin": [["II.06", "Crude Palm Kernel Stearin"]],
    dpmo: [["II.07", "Degummed Palm Mesocarp Oil"]], "low-ffa-cpo": [["II.08", "Low FFA CPO"]], soapstock: [["II.09", "Soap Stock"]],
    "split-fa": [["II.10", "Split CPO"], ["II.11", "Split CPKO"], ["III.13", "Split RBDPO"], ["III.14", "Split RBDPKO"]],
    "split-pfad": [["II.12", "Split PFAD"], ["II.13", "Split PKFAD"]], "glycerine-water": [["II.14", "Glycerine Water"]],
    rbdpo: [["III.02", "RBD Palm Oil"]], pfad: [["III.03", "PFAD"]], rbdpko: [["III.04", "RBD Palm Kernel Oil"]], pkfad: [["III.05", "PKFAD"]],
    sbe: [["III.06", "Spent Bleaching Earth"]], "inedible-rbdpo": [["III.07", "Inedible Refined Palm Oil"]],
    "refined-tech-oil": [["III.08", "Refined POME Oil"]], olein: [["III.09", "RBD Palm Olein"]], stearin: [["III.10", "RBD Palm Stearin"]],
    "pk-olein": [["III.11", "RBD Palm Kernel Olein"]], "pk-stearin": [["III.12", "RBD Palm Kernel Stearin"]],
    "hydro-pfad": [["III.17", "Hydrogenated PFAD"], ["III.18", "Hydrogenated PKFAD"]],
    "red-edible-oil": [["IV.01", "Minyak Makan Merah"]], "super-olein": [["IV.02", "Super Olein"]], pmf: [["IV.03", "Palm Mid Fraction"]],
    hydrofat: [["IV.04", "Hydrogenated RBDPO"], ["IV.05", "Hydrogenated RBD Olein"], ["V.05", "Palm Oil-based Hydrogenated Fat"]],
    "hydro-stearin": [["IV.06", "Hydrogenated RBD Stearin"]],
    "hydro-pk": [["IV.07", "Hydrogenated RBDPKO"], ["IV.08", "Hydrogenated RBD PK Olein"], ["IV.09", "Hydrogenated RBD PK Stearin"], ["V.06", "Palm Kernel-based Hydrogenated Fat"]],
    interesterified: [["IV.10", "Inter-esterified Oil and Fats"]], opo: [["IV.10", "Inter-esterified Oil and Fats"]],
    "super-pk-olein": [["IV.11", "Super Palm Kernel Olein"]], "pk-mid": [["IV.12", "Palm Kernel Mid Fraction"]],
    "re-esterified": [["IV.13", "Re-Esterified Fats"], ["IV.14", "Re-esterified Palm Oil"]],
    "fatty-acid": [["IV.15", "Asam Lemak berbasis Palm Oil"]], "palmitic-acid": [["IV.15", "Asam Lemak berbasis Palm Oil"]],
    "lauric-acid": [["IV.16", "Asam Lemak berbasis PKO (Lauric)"]], "myristic-acid": [["IV.16", "Asam Lemak berbasis PKO (Lauric)"]],
    "oleic-acid": [["IV.17", "Asam Oleat"]], "stearic-acid": [["IV.18", "Asam Stearat"]],
    gmo: [["IV.19", "Glyceride Mono Oleat"]], gms: [["IV.20", "Glyceride Mono Stearate"]], gml: [["IV.21", "Glyceride Mono Laurate"]],
    mct: [["IV.22", "Medium Chain Triglyceride"]], "fatty-alcohol": [["IV.23", "Alkohol Lemak"]], "palm-wax": [["IV.24", "Palm Wax"]],
    "soap-noodle": [["IV.25", "Soap Noodle"]],
    "distilled-pfad": [["IV.26", "Straight Distilled Fatty Acid"], ["IV.27", "Distilled PFAD"], ["IV.28", "Distilled PKFAD"]],
    "me-oleo": [["IV.29", "Methyl Ester (ME)"]], "foh-residue": [["IV.30", "Fatty Alcohol Residue"]], fame: [["IV.31", "Biodiesel FAME"]],
    "fatty-matter": [["IV.32", "Fatty Matter"]], "light-end": [["IV.32", "Fatty Matter"]], "heavy-end": [["IV.32", "Fatty Matter"]],
    "crude-glycerin": [["IV.33", "Crude Glycerine"]], mtag: [["IV.34", "MTAG"]], "bio-olefin": [["IV.35", "Bio olefin"]],
    "sbe-oil": [["IV.36", "Recovered Oil / SBE Oil"]], "de-oiled-be": [["IV.37", "De-Oiled Bleaching Earth"]],
    "cooking-oil": [["V.01", "Minyak Goreng"]], carotene: [["V.02", "Carotene"]], "vit-e": [["V.03", "Vitamin E"]], squalene: [["V.03", "Vitamin E"]],
    vanaspati: [["V.04", "Vegetable Ghee"]],
    "functional-fat": [["V.07", "Palm Oil-based Functional Fats"]], "bakery-fat": [["V.07", "Palm Oil-based Functional Fats"]], "frying-fat": [["V.07", "Palm Oil-based Functional Fats"]],
    "lauric-fat": [["V.08", "PKO-based Functional Fats"]], "coating-fat": [["V.08", "PKO-based Functional Fats"]],
    cbe: [["V.09", "Cocoa Butter Alternatives"]], cbs: [["V.09", "Cocoa Butter Alternatives"]], cbr: [["V.09", "Cocoa Butter Alternatives"]],
    margarine: [["V.10", "Margarine"]], shortening: [["V.11", "Shortening"]], emulsifier: [["V.12", "Emulsifier"]],
    creamer: [["V.13", "Non-dairy Creamer"]], "super-hard-stearin": [["V.14", "Super Hard Palm Stearin"]], "soap-bar": [["V.15", "Soap Bar"]],
    "fatty-amine": [["V.16", "Amide Surfactant"]], "alkyl-ester": [["V.17", "Alkil Fatty Alcohol"]], egds: [["V.18", "Ethylene Glycol (ester)"]],
    c8c10: [["V.20", "Fractionated Fatty Acid"]], "pure-foh": [["V.22", "Refined Fatty Alcohol"], ["V.23", "Pure Cut Fatty Alcohol"]],
    sls: [["V.24", "Biosurfactant"]], mes: [["V.26", "Functional Chemical Methyl Ester based"]], biolube: [["V.26", "Functional Chemical Methyl Ester based"]],
    dfame: [["V.27", "Distilled Palm Fatty Acid Methyl Ester"]],
    "green-diesel": [["V.28", "Drop-in biofuel"]], saf: [["V.28", "Drop-in biofuel"]], "green-gasoline": [["V.28", "Drop-in biofuel"]],
    "refined-glycerin": [["V.29", "Refined Glycerine"]], "diluted-glycerin": [["V.30", "Diluted Glycerine"]],
    "yellow-glycerin": [["V.31", "Yellow Glycerine"]], "glycerin-pitch": [["V.32", "Glycerine Pitch"]], bioplastic: [["V.33", "Bioplastics"]],
    ethoxylate: [["V.34", "Biosurfactant"]], sles: [["V.34", "Biosurfactant"]], apg: [["V.34", "Biosurfactant"]],
    esterquat: [["V.34", "Biosurfactant"]], capb: [["V.34", "Biosurfactant"]], alkane: [["V.36", "Alkane CE1213"]]
  };
  D.permNo = P;
})();
