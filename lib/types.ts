export interface Ingredient {
  id: string;
  name: string;
  brand?: string | null;
  type: string;
  categories: string[];
  description: {
    short: string;
    full: string;
  };
  specifications: {
    purity?: string;
    form?: string;
    color?: string;
    particle_size?: string;
    moisture?: string;
    ph_value?: string;
    assay?: string;
    protein_content?: string;
    phycocyanin?: string;
    potency?: string;
    heavy_metals?: {
      lead?: string;
      arsenic?: string;
      mercury?: string;
      cadmium?: string;
    };
    microbiological?: {
      total_plate_count?: string;
      yeast_mold?: string;
      e_coli?: string;
      salmonella?: string;
      staphylococcus_aureus?: string;
      [key: string]: string | undefined;
    };
    [key: string]: any;
  };
  cas_number?: string | null;
  einecs_number?: string | null;
  botanical_name?: string | null;
  grade: string[];
  supplier: {
    name: string;
    company: string;
    country: string;
    manufacturing_location: string;
    contact: {
      phone: string;
      email: string;
      website: string;
    };
    certifications: string[];
  };
  certifications: string[];
  regulatory_status: {
    fda?: string;
    efsa?: string;
    novel_food?: string;
    health_claims?: string;
    [key: string]: string | undefined;
  };
  allergen_information: string;
  gmo_status: string;
  applications: string[];
  solubility?: string;
  storage_conditions: string;
  shelf_life: string;
  packaging_options: string[];
  commercial_information: {
    minimum_order_quantity: string;
    price_range: string;
    lead_time: string;
    available_regions: string[];
    payment_terms: string;
  };
  documents: {
    coa?: string;
    sds?: string;
    specs?: string;
    certifications?: string;
    regulatory?: string;
    [key: string]: string | undefined;
  };
  technical_data: {
    recommended_dosage?: string;
    bioavailability?: string;
    stability?: string;
    compatibility?: string;
    advantages?: string;
    [key: string]: string | undefined;
  };
  images?: string[];
  manufacturing_process?: string;
  quality_control?: string;
  sustainability?: string | {
    eco_friendly?: boolean;
    carbon_neutral?: boolean;
    sustainable_sourcing?: boolean;
    water_efficient?: boolean;
    [key: string]: boolean | undefined;
  };
}
