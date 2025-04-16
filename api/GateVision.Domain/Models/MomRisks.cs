using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Domain.Models
{
    public class MomRisks : BaseEntity
    {
        public int Id { get; set; }
        public int MomId { get; set; }
        public int GateId { get; set; }
        public string RiskTitle { get; set; }
        public string Mitigation { get; set; }
        public DateTime DueDate { get; set; }
        public int OwnerId { get; set; }
        public int Status { get; set; }
        public bool IsGateApproved { get; set; }
        public bool CanClosePrj { get; set; }

    }   
}
