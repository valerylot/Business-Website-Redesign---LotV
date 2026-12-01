using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace api.Models
{
    public class Restaurant : BaseEntity
    {
        public string Name { get; set; } = string.Empty;
        public string Tagline { get; set; } = string.Empty;
        public string ContactLink { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Hours { get; set; } = string.Empty;
        public string Days { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public string Address { get; set; } = string.Empty;
        public string FooterTagline { get; set; } = string.Empty;
    }
}