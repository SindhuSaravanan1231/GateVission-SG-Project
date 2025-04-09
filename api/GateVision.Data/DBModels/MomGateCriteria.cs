using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Data.DBModels
{
    public class MomGateCriteria : BaseEntity
    {
        public int Id { get; set; }
        public int CriteriaId { get; set; }
        public int MomId { get; set; }
        public int GateId {  get; set; }
        public string Description { get; set; }
        public int score { get; set; }
        public bool IsGateApproved { get; set; }
        public bool CanClosePrj { get; set; }

    }
}
