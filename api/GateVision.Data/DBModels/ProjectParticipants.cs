using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Data.DBModels
{
    public class ProjectParticipants : BaseEntity
    {
        public int Id { get; set; }
        public int ProjectId { get; set; }
        public int  UserId { get; set; }
        public int TeamId { get; set; }
        public int RoleId { get; set; }

    }
}
