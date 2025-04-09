using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Data.DBModels
{
    public class MOMParticipants : BaseEntity
    {
        public int Id { get; set; }
        public int MomId { get; set; }
        public int RoleId { get; set;}
        public int UserId { get; set; }
        public bool Attendance {  get; set; }

    }
}
