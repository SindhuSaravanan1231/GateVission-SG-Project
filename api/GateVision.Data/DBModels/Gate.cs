using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Data.DBModels
{
    public class Gate : BaseEntity
    {
        public int Id { get; set; }
        public int TemplateId { get; set; }
        public int GateNumber { get; set; }
        public string GateGoal { get; set;}
    }
}
