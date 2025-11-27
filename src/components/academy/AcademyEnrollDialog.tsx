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
      <DialogContent className="w-[calc(100vw-2rem)] sm:w-[calc(100vw-4rem)] max-w-4xl max-h-[85vh] sm:max-h-[90vh]">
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
