using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Domain.Models
{
    public class SubTask : BaseEntity
    {
        public int Id { get; set; }
        public int TaskId { get; set; }
        public int GateId { get; set; }
        public int AssignedRoleId { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
    }
}
