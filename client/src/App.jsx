import { regionalSlug } from './nerd/data/regionalServices.mjs';
import { Regional } from './nerd/components/Languages';
import {Pricing} from './nerd/components/Offer';
import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useParams, useLocation, Navigate } from 'react-router-dom';
import ShellHeader from './nerd/components/ShellHeader';
import ShellFooter from './nerd/components/ShellFooter';
import { BookCallProvider } from './nerd/components/bookCall/BookCallContext';
import BookCallModal from './nerd/components/bookCall/BookCallModal';
import FloatingActions from './nerd/components/FloatingActions';
import SmoothScroll from './nerd/components/SmoothScroll';
import CursorGlow from './nerd/components/CursorGlow';
import RouteNProgress from './nerd/components/RouteNProgress';
import ScrollToTop from './nerd/components/ScrollToTop';
import PreferTrailingSlash from './nerd/components/PreferTrailingSlash';
import GoogleAnalytics from './nerd/components/GoogleAnalytics';
import BootSplash from './nerd/components/BootSplash';
import GlobalScrollReveal from './nerd/components/GlobalScrollReveal';
import NHome from './nerd/pages/NHome';
import NServices from './nerd/pages/NServices';
const NTechnologies = lazy(() => import('./nerd/pages/NTechnologies'));
const TechnologyAiLanding = lazy(() => import('./nerd/pages/TechnologyAiLanding'));
const NApps = lazy(() => import('./nerd/pages/NApps'));
import NIndustries from './nerd/pages/NIndustries';
import NPortfolio from './nerd/pages/NPortfolio';
import NProjectPage from './nerd/pages/NProjectPage';
const NAbout = lazy(() => import('./nerd/pages/NAbout'));
const NFaq = lazy(() => import('./nerd/pages/NFaq'));
const NBlog = lazy(() => import('./nerd/pages/NBlog'));
const NBlogPost = lazy(() => import('./nerd/pages/NBlogPost'));
const NAdvertise = lazy(() => import('./nerd/pages/NAdvertise'));
const NContact = lazy(() => import('./nerd/pages/NContact'));
const NEstimate = lazy(() => import('./nerd/pages/NEstimate'));
const NProposal = lazy(() => import('./nerd/pages/NProposal'));
const NServicePage = lazy(() => import('./nerd/pages/NServicePage'));
const ServicePracticeLanding = lazy(() => import('./nerd/pages/ServiceGuide').then(m=>({default:m.PracticeGuide})));
const NResourcePage = lazy(() => import('./nerd/pages/NResourcePage'));
const NBrand = lazy(() => import('./nerd/pages/NBrand'));
const NPrivacy = lazy(() => import('./nerd/pages/legal/NPrivacy'));
const NTerms = lazy(() => import('./nerd/pages/legal/NTerms'));
const NRefund = lazy(() => import('./nerd/pages/legal/NRefund'));
const NFulfilment = lazy(() => import('./nerd/pages/legal/NFulfilment'));
const AdminLogin = lazy(() => import('./nerd/pages/admin/AdminLogin'));
const AdminGuard = lazy(() => import('./nerd/pages/admin/AdminGuard'));
const TeamGuard = lazy(() => import('./nerd/pages/team/TeamGuard'));
const TeamLayout = lazy(() => import('./nerd/pages/team/TeamLayout'));
const TeamDashboard = lazy(() => import('./nerd/pages/team/TeamDashboard'));
const TeamMembers = lazy(() => import('./nerd/pages/team/TeamMembers'));
const TeamMyRole = lazy(() => import('./nerd/pages/team/TeamMyRole'));
const TeamPolicies = lazy(() => import('./nerd/pages/team/TeamPolicies'));
const TeamWeeklyHours = lazy(() => import('./nerd/pages/team/TeamWeeklyHours'));
import NNotFound from './nerd/pages/NNotFound';

const AdminOverview = lazy(() => import('./nerd/pages/admin/AdminOverview'));
const AdminPostsList = lazy(() => import('./nerd/pages/admin/AdminPostsList'));
const AdminPostEditor = lazy(() => import('./nerd/pages/admin/AdminPostEditor'));
const AdminAds = lazy(() => import('./nerd/pages/admin/AdminAds'));
const AdminMedia = lazy(() => import('./nerd/pages/admin/AdminMedia'));

function AdminPage({ children }) {
  return (
    <Suspense fallback={<p className="ndx-container" role="status">Loading admin page…</p>}>
      {children}
    </Suspense>
  );
}

function NBlogPostRoute() {
  const { slug } = useParams();
  return <NBlogPost key={slug ?? ''} />;
}

import './nerd/studio15.css';
function AppRoutes() {
  const {pathname}=useLocation();
  const local=pathname.match(/^\/(ar|fa)(?:\/|$)/);
  if(local&&(pathname.length<=4||regionalSlug(pathname)))return <><GoogleAnalytics/><Regional key={pathname} lang={local[1]}/></>;
  return (
    <>
      <PreferTrailingSlash />
      <ScrollToTop />
      <GoogleAnalytics />
      <RouteNProgress />
      <div className="ndx-app-stack">
        <ShellHeader />
        <main className="ndx-main">
          <Suspense fallback={<p data-route-loading role="status" className="ndx-container">Loading…</p>}><Routes>
            <Route path="/pricing/" element={<Pricing page/>} />
            <Route path="/" element={<NHome />} />
            {/* Trailing-slash public routes (match Cloudflare Pages …/index.html URLs) */}
            <Route path="/services/" element={<NServices />} />
            <Route path="/services" element={<Navigate to="/services/" replace />} />
            <Route path="/services/practice/:practiceId/" element={<ServicePracticeLanding />} />
            <Route path="/services/practice/:practiceId" element={<ServicePracticeLanding />} />
            <Route path="/services/:slug/" element={<NServicePage />} />
            <Route path="/services/:slug" element={<NServicePage />} />
            <Route path="/brand/" element={<NBrand />} />
            <Route path="/brand" element={<Navigate to="/brand/" replace />} />
            <Route path="/resources/:slug/" element={<NResourcePage />} />
            <Route path="/resources/:slug" element={<NResourcePage />} />
            <Route path="/technologies/:category/:slug/" element={<TechnologyAiLanding />} />
            <Route path="/technologies/:category/:slug" element={<TechnologyAiLanding />} />
            <Route path="/technologies/" element={<NTechnologies />} />
            <Route path="/technologies" element={<Navigate to="/technologies/" replace />} />
            <Route path="/apps/" element={<NApps />} />
            <Route path="/apps" element={<Navigate to="/apps/" replace />} />
            <Route path="/portfolio/" element={<NPortfolio />} />
            <Route path="/portfolio" element={<Navigate to="/portfolio/" replace />} />
            <Route path="/projects/" element={<Navigate to="/portfolio/" replace />} />
            <Route path="/projects" element={<Navigate to="/portfolio/" replace />} />
            <Route path="/projects/:slug/" element={<NProjectPage />} />
            <Route path="/projects/:slug" element={<NProjectPage />} />
            <Route path="/industries/" element={<Navigate to="/services/" replace />} />
            <Route path="/industries" element={<Navigate to="/services/" replace />} />
            <Route path="/about/" element={<NAbout />} />
            <Route path="/about" element={<Navigate to="/about/" replace />} />
            <Route path="/faq/" element={<NFaq />} />
            <Route path="/faq" element={<Navigate to="/faq/" replace />} />
            <Route path="/blog/" element={<NBlog />} />
            <Route path="/blog" element={<Navigate to="/blog/" replace />} />
            <Route path="/blog/:slug/" element={<NBlogPostRoute />} />
            <Route path="/blog/:slug" element={<NBlogPostRoute />} />
            <Route path="/advertise/" element={<NAdvertise />} />
            <Route path="/advertise" element={<Navigate to="/advertise/" replace />} />
            <Route path="/contact/" element={<NContact />} />
            <Route path="/contact" element={<Navigate to="/contact/" replace />} />
            <Route path="/estimate/" element={<NEstimate />} />
            <Route path="/estimate" element={<Navigate to="/estimate/" replace />} />
            <Route path="/proposal/" element={<NProposal />} />
            <Route path="/proposal" element={<Navigate to="/proposal/" replace />} />
            <Route path="/privacy/" element={<NPrivacy />} />
            <Route path="/privacy" element={<Navigate to="/privacy/" replace />} />
            <Route path="/terms/" element={<NTerms />} />
            <Route path="/terms" element={<Navigate to="/terms/" replace />} />
            <Route path="/refund/" element={<NRefund />} />
            <Route path="/refund" element={<Navigate to="/refund/" replace />} />
            <Route path="/fulfilment/" element={<NFulfilment />} />
            <Route path="/fulfilment" element={<Navigate to="/fulfilment/" replace />} />
            <Route path="/login" element={<AdminLogin />} />
            <Route path="/admin/login" element={<Navigate to="/login" replace />} />
            <Route path="/admin" element={<AdminGuard />}>
              <Route index element={<Navigate to="overview" replace />} />
              <Route path="overview" element={<AdminPage><AdminOverview /></AdminPage>} />
              <Route path="posts" element={<AdminPage><AdminPostsList /></AdminPage>} />
              <Route path="posts/new" element={<AdminPage><AdminPostEditor /></AdminPage>} />
              <Route path="posts/:id/edit" element={<AdminPage><AdminPostEditor /></AdminPage>} />
              <Route path="ads" element={<AdminPage><AdminAds /></AdminPage>} />
              <Route path="media" element={<AdminPage><AdminMedia /></AdminPage>} />
            </Route>
            <Route path="/team" element={<TeamGuard />}>
              <Route element={<TeamLayout />}>
                <Route index element={<TeamDashboard />} />
                <Route path="members" element={<TeamMembers />} />
                <Route path="my-role" element={<TeamMyRole />} />
                <Route path="policies" element={<TeamPolicies />} />
                <Route path="hours" element={<TeamWeeklyHours />} />
              </Route>
            </Route>
            <Route path="*" element={<NNotFound />} />
          </Routes></Suspense>
          <GlobalScrollReveal />
        </main>
        <ShellFooter />
        <FloatingActions />
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <BookCallProvider>
        <div className="ndx-app">
          <SmoothScroll />
          <CursorGlow />
          <BootSplash />
          <AppRoutes />
          <BookCallModal />
        </div>
      </BookCallProvider>
    </Router>
  );
}

export default App;
