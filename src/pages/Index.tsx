import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DecisionTree } from "@/components/DecisionTree";
import { FeatureFinder } from "@/components/FeatureFinder";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { TreePine, Search } from "lucide-react";
import { appsData } from "@/data/appsData";
import wabLogo from "@/assets/WAB_Acronym_FullC_vertical.png";
import { useTranslation } from "react-i18next";

const Index = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-bg">
      <div className="container mx-auto px-4 py-8">
        {/* Language Switcher */}
        <div className="flex justify-end mb-4">
          <LanguageSwitcher />
        </div>

        {/* Feedback Link */}
        <div className="text-center mb-4">
          <p className="text-sm text-muted-foreground">
            <a 
              href="https://forms.office.com/r/N0miwxzxNB" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors underline"
            >
              {t("common.feedbackLink")}
            </a>
          </p>
        </div>

        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img src={wabLogo} alt={t("common.wabLogo")} className="h-16 w-auto rotate-90" />
        </div>

        {/* Main Content with Tabs */}
        <Tabs defaultValue="finder" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="finder" className="flex items-center gap-2">
              <Search className="w-4 h-4" />
              <span className="hidden md:inline">{t("common.featureFinder")}</span>
            </TabsTrigger>
            <TabsTrigger value="tree" className="flex items-center gap-2">
              <TreePine className="w-4 h-4" />
              <span className="hidden md:inline">{t("common.decisionTree")}</span>
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="finder" className="mt-0">
            <FeatureFinder data={appsData} />
          </TabsContent>
          
          <TabsContent value="tree" className="mt-0">
            <DecisionTree data={appsData} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;