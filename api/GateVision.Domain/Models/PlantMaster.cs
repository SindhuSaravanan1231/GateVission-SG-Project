using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Domain.Models
{
    public class PlantMaster : BaseEntity
    {
        public int Id { get; set; }
        public string BusinessId { get; set; }
        public string BusinessName {  get; set; }
        public string ProcessId { get; set; }
        public string ProcessName { get; set; }
        public string RegionId {  get; set; }
        public string RegionName { get; set; }
        public string CountryId {  get; set; }
        public string CountryName { get; set; }
        public string PlantId {  get; set; }
        public string PlantName { get; set;}
        public string PlantCode { get; set; }
        public string LineId { get; set;}
        public string LineName { get; set;}
    }
}
