import Icon from '@/components/ui/AppIcon';

interface MaintenanceTask {
  id: string;
  equipment: string;
  taskType: string;
  frequency: string;
  lastCompleted: string;
  nextScheduled: string;
  priority: 'high' | 'medium' | 'low';
}

interface MaintenanceScheduleProps {
  tasks: MaintenanceTask[];
}

const MaintenanceSchedule = ({ tasks }: MaintenanceScheduleProps) => {
  const priorityConfig = {
    high: { color: 'text-error', bg: 'bg-error/10', icon: 'ExclamationTriangleIcon' },
    medium: { color: 'text-warning', bg: 'bg-warning/10', icon: 'ExclamationCircleIcon' },
    low: { color: 'text-success', bg: 'bg-success/10', icon: 'InformationCircleIcon' }
  };

  return (
    <div className="bg-card rounded-xl shadow-md border border-border p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
          <Icon name="WrenchScrewdriverIcon" size={24} variant="outline" className="text-warning" />
        </div>
        <div>
          <h2 className="text-2xl font-headline font-bold text-foreground">Maintenance Schedule</h2>
          <p className="text-sm text-muted-foreground">Upcoming calibration and maintenance tasks</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Equipment</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Task Type</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Frequency</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Last Completed</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Next Scheduled</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Priority</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => {
              const config = priorityConfig[task.priority];
              
              return (
                <tr key={task.id} className="border-b border-border hover:bg-muted transition-colors">
                  <td className="py-4 px-4">
                    <span className="text-sm font-medium text-foreground">{task.equipment}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-muted-foreground">{task.taskType}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-muted-foreground">{task.frequency}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-muted-foreground">{task.lastCompleted}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm font-medium text-foreground">{task.nextScheduled}</span>
                  </td>
                  <td className="py-4 px-4">
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 ${config.bg} rounded-full`}>
                      <Icon name={config.icon as any} size={14} variant="solid" className={config.color} />
                      <span className={`text-xs font-semibold ${config.color} capitalize`}>{task.priority}</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MaintenanceSchedule;