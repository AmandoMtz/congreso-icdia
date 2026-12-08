import type { ConferenceId, PaletteId } from "./content";

/**
 * Configuración editable por el comité organizador.
 * Las dos marcas son propuestas visuales: al elegir la definitiva, puedes
 * ocultar el comparador y fijar los valores predeterminados.
 */
export const siteConfig: {
  defaultConference: ConferenceId;
  defaultPalette: PaletteId;
  showIdentityPreview: boolean;
  eventYear: string;
  date: string;
  venue: string;
  registrationUrl: string;
  contactEmail: string;
  programUrl: string;
} = {
  defaultConference: "enginex",
  defaultPalette: "vino",
  showIdentityPreview: false,
  eventYear: "2027",
  date: "Fecha por confirmar",
  venue: "Tampico, México · sede por confirmar",
  registrationUrl: "",
  contactEmail: "",
  programUrl: "",
};
