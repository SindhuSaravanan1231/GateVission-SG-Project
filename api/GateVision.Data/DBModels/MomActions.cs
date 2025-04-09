using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Data.DBModels
{
    public class MomActions :BaseEntity
    {
        public int Id { get; set; }
        public int MomId { get; set; }
        public int GateId {  get; set; }
        public string ActionItem { get; set; }
        public DateTime DueDate { get; set; }
        public int ResponsibleUser {  get; set; }
        public int Status { get; set; }
        public bool IsGateApproved { get; set; }
        public bool CanClosePrj { get; set; }
    }
}
