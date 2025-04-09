using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Data.DBModels
{
    public class Team : BaseEntity
    {
        public int Id { get; set; }
        public int TeamId { get; set; }
        public string TeamName { get; set; }
    }
}
