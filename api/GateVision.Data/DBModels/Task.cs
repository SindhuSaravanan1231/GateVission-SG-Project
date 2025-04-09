using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Data.DBModels
{
    public class Task : BaseEntity
    {
        public int Id { get; set; }
        public int TemplateId { get; set; }
        public int GateId { get; set; }
        public string TaskName { get; set; }
        public DateTime StartDate {  get; set; }
        public DateTime EndDate { get; set; }
    }
}
