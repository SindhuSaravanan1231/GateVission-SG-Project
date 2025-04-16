using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Domain.Models
{
    public class Project : BaseEntity
    {
        public int Id { get; set; }
        public int TemplateId { get; set; }
        public int ProjectId { get; set; }
        public string ProjectName { get; set; }
        public int TotalGates { get; set; }
        public int CurrentGate { get; set; }
        public string GateVersion { get; set; }
        public string SCADAVersion { get; set; }
        public DateTime ProjectStartDate { get; set; }
        //Plant details need to be updated
        public string PlantId { get; set; }
        public string PlantCode {  get; set; }
    }
}
