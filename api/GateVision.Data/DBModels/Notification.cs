using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Data.DBModels
{
    public class Notification : BaseEntity
    {
        public int Id { get; set; }
        public int ProjectId { get; set; }
        public int GateId { get; set; }
        public int RoleId { get; set; }
        public int UserId { get; set; }
        public int Status { get; set; }
        public string Message {  get; set; }
        public DateTime DueDate { get; set; }
    }
}
