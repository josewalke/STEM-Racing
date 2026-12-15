import { PartnersPage } from "./app/pages/PartnersPage";
import { EmbajadoresPage } from "./app/pages/EmbajadoresPage";
import { LegalPage } from "./app/pages/LegalPage";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { RootLayout } from "./app/layouts/RootLayout";
import { HomePage } from "./app/pages/HomePage";
import { NotFoundPage } from "./app/pages/NotFoundPage";
import {
  AcademyPage,
  CalendarioPage,
  CentrosPage,
  ContactoPage,
  DesafioPage,
  DescargasPage,
  InscribetePage,
  MediaPage,
  PrensaPage,
} from "./app/pages/ContentPages";
import { MaterialPage } from "./app/pages/MaterialPage";
import { SoftwarePage } from "./app/pages/SoftwarePage";
import { StemRacingSpainPage } from "./app/pages/StemRacingSpainPage";
import { LocaleProvider } from "./app/i18n/LocaleProvider";

export default function App() {
  return (
    <LocaleProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "") || "/"}>
        <Routes>
          <Route element={<RootLayout />}>
            <Route index element={<HomePage />} />
            <Route path="stem-racing-spain" element={<StemRacingSpainPage />} />
            <Route path="competicion" element={<Navigate to="/competicion/desafio" replace />} />
            <Route path="competicion/desafio" element={<DesafioPage />} />
            <Route path="competicion/descargas" element={<DescargasPage />} />
            <Route path="competicion/inscribete" element={<InscribetePage />} />
            <Route path="competicion/material" element={<MaterialPage />} />
            <Route path="competicion/calendario" element={<CalendarioPage />} />
            <Route path="software" element={<SoftwarePage />} />
            <Route path="centros-de-fabricacion" element={<CentrosPage />} />
            <Route path="embajadores" element={<EmbajadoresPage />} />
            <Route path="partners" element={<PartnersPage />} />
            <Route path="media" element={<MediaPage />} />
            <Route path="prensa" element={<PrensaPage />} />
            <Route path="madcup-academy" element={<AcademyPage />} />
            <Route path="contacto" element={<ContactoPage />} />
            <Route path="aviso-legal" element={<LegalPage page="aviso-legal" />} />
            <Route path="cookies" element={<LegalPage page="cookies" />} />
            <Route path="privacidad" element={<LegalPage page="privacidad" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LocaleProvider>
  );
}
