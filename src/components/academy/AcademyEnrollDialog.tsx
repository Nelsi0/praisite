import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useI18n } from "@/i18n/i18n";
import AcademyEnrollForm from "./AcademyEnrollForm";

interface AcademyEnrollDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  course: string;
}

const AcademyEnrollDialog: React.FC<AcademyEnrollDialogProps> = ({ open, onOpenChange, course }) => {
  const { t } = useI18n();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="mx-4 w-[min(100vw-2rem,640px)] rounded-xl sm:max-w-3xl max-h-[min(95vh,800px)]">
        <DialogHeader>
          <DialogTitle>
            {t("academy.enroll.dialogTitle")} {course ? `— ${course}` : ""}
          </DialogTitle>
          <DialogDescription>
            {t("academy.enroll.dialogDesc")}
          </DialogDescription>
        </DialogHeader>
        <AcademyEnrollForm
          course={course}
          onSuccess={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

export default AcademyEnrollDialog;
