using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Data.DBModels
{
    public class GateCriteria : BaseEntity
    {
        public int Id { get; set; }
        public int TemplateId {  get; set; }
        public int GateId { get; set; }
        public string Criterion { get; set; }
        public string Description { get; set; }
        public string TemplateScope { get; set; }
    }
}
