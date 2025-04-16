using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Domain.Models
{
    public class GanttMaster : BaseEntity
    {
        public int Id { get; set; }
        public int TemplateId { get; set; }
        public int ProjectId { get; set; }
        public int GateId { get; set; }
        public int TaskId { get; set; }
        public int SubTaskId { get; set; }
        public int RoleId { get; set; }
        public int UserId { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime ActualStartDate { get; set; }
        public DateTime CompletionDate { get; set; }
        public DateTime ActualCompletionDate { get; set; }
        public DateTime UpdatedCompletionDate { get; set; }
        public bool IsMilestone { get; set; }
        public string Remarks { get; set; }

    }
}
