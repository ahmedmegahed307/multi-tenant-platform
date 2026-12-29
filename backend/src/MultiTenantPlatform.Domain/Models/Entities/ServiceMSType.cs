using MultiTenantPlatform.Domain.Models.Common;

namespace MultiTenantPlatform.Domain.Models.Entities
{
    public class ServiceMSType : EntityBase
    {
        public int JobId { get; set; }
        public int MSTypeId { get; set; }
        public bool Completed { get; set; }
        //public int FromCallType { get; set; }
        //public int FromAsset { get; set; }
        //public bool VisibleOnClient { get; set; }
        //public int FromCallSubtype { get; set; }
        //public int CertificateId { get; set; }
        //public int VisibleOnClientCert { get; set; } 
    }
}
