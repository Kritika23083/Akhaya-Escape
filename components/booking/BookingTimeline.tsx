import { CheckCircle2, Circle, Clock } from "lucide-react";

export type BookingStatus = 
  | "NEW" 
  | "HOST_REVIEW" 
  | "AVAILABILITY_CONFIRMED" 
  | "PAYMENT_LINK_SENT" 
  | "PAID" 
  | "CONFIRMED" 
  | "STAY_COMPLETED" 
  | "CANCELLED" 
  | "REJECTED";

interface BookingTimelineProps {
  status: BookingStatus;
}

const STAGES = [
  { id: "request", label: "Request Received", statuses: ["NEW", "HOST_REVIEW", "AVAILABILITY_CONFIRMED", "PAYMENT_LINK_SENT", "PAID", "CONFIRMED", "STAY_COMPLETED"] },
  { id: "review", label: "Availability Checked", statuses: ["AVAILABILITY_CONFIRMED", "PAYMENT_LINK_SENT", "PAID", "CONFIRMED", "STAY_COMPLETED"] },
  { id: "payment", label: "Payment Received", statuses: ["PAID", "CONFIRMED", "STAY_COMPLETED"] },
  { id: "confirmed", label: "Booking Confirmed", statuses: ["CONFIRMED", "STAY_COMPLETED"] },
  { id: "completed", label: "Stay Completed", statuses: ["STAY_COMPLETED"] }
];

export function BookingTimeline({ status }: BookingTimelineProps) {
  if (status === "CANCELLED" || status === "REJECTED") {
    return (
      <div className="bg-red-50 text-red-800 p-4 rounded-xl border border-red-100 flex items-center gap-3">
        <Circle className="w-5 h-5 fill-red-500 text-red-500" />
        <div>
          <h4 className="font-medium text-sm">Booking {status === "CANCELLED" ? "Cancelled" : "Rejected"}</h4>
          <p className="text-xs opacity-80 mt-0.5">This booking request did not proceed.</p>
        </div>
      </div>
    );
  }

  // Find the index of the last stage that includes the current status
  let currentStageIndex = -1;
  STAGES.forEach((stage, index) => {
    if (stage.statuses.includes(status)) {
      currentStageIndex = index;
    }
  });

  return (
    <div className="py-4">
      <div className="relative flex justify-between">
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-neutral/10 -translate-y-1/2 z-0" />
        
        <div 
          className="absolute top-1/2 left-0 h-0.5 bg-primary -translate-y-1/2 z-0 transition-all duration-500"
          style={{ width: `${Math.max(0, (currentStageIndex / (STAGES.length - 1)) * 100)}%` }}
        />

        {STAGES.map((stage, index) => {
          const isCompleted = index <= currentStageIndex;
          const isCurrent = index === currentStageIndex;

          return (
            <div key={stage.id} className="relative z-10 flex flex-col items-center">
              <div 
                className={`
                  w-6 h-6 rounded-full flex items-center justify-center bg-white border-2 transition-colors
                  ${isCompleted ? 'border-primary text-primary' : 'border-neutral/20 text-neutral/20'}
                  ${isCurrent ? 'ring-4 ring-primary/20' : ''}
                `}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 fill-primary text-white" />
                ) : (
                  <Circle className="w-3 h-3 fill-current" />
                )}
              </div>
              <span 
                className={`
                  absolute top-8 w-24 text-center text-[10px] uppercase tracking-wider font-bold
                  ${isCompleted ? 'text-primary' : 'text-neutral/40'}
                `}
              >
                {stage.label}
              </span>
            </div>
          );
        })}
      </div>
      <div className="h-12" /> {/* Spacer for labels */}
    </div>
  );
}
