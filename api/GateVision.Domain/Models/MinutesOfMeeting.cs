using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Domain.Models
{
    public class MinutesOfMeeting : BaseEntity
    {
        public int Id { get; set; }
        public int TemplateId { get; set; }
        public int ProjectId { get; set; }
        public int GateId { get; set; }
        public int RoleId { get; set; }
        public DateTime MeetingDate { get; set; }
        public int Status { get; set; }
        public string GateVersion { get; set; }
    }
}
