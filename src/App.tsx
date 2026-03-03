import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Puzzles from "./pages/Puzzles";
import Play from "./pages/Play";
import Progress from "./pages/Progress";
import SeatingPuzzlePage from "./pages/SeatingPuzzle";
import BloodRelationsPuzzlePage from "./pages/BloodRelationsPuzzle";
import DirectionPuzzlePage from "./pages/DirectionPuzzle";
import CodingPuzzlePage from "./pages/CodingPuzzle";
import LogicFlowPage from "./pages/LogicFlowPage";
import DeductionPuzzlePage from "./pages/DeductionPuzzlePage";
import Topics from "./pages/Topics";
import TopicLearning from "./pages/TopicLearning";
import TopicPlay from "./pages/TopicPlay";
import CompanyRound from "./pages/CompanyRound";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/puzzles" element={<Puzzles />} />
          <Route path="/play" element={<Play />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/puzzle/seating" element={<SeatingPuzzlePage />} />
          <Route path="/puzzle/relations" element={<BloodRelationsPuzzlePage />} />
          <Route path="/puzzle/direction" element={<DirectionPuzzlePage />} />
          <Route path="/puzzle/coding" element={<CodingPuzzlePage />} />
          <Route path="/puzzle/logic" element={<LogicFlowPage />} />
          <Route path="/puzzle/deduction" element={<DeductionPuzzlePage />} />
          <Route path="/topics" element={<Topics />} />
          <Route path="/topic/:topicId" element={<TopicLearning />} />
          <Route path="/topic/:topicId/play/:level" element={<TopicPlay />} />
          <Route path="/company/:companyId" element={<CompanyRound />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
