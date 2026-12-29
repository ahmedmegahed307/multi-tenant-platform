using System;
using System.Collections.Generic;
using System.Text;

namespace MultiTenantPlatform.Domain.Constants
{
    public static class Policies
    {
        public const string AdminOnly = "AdminOnly";
        public const string EngineerOnly = "EngineerOnly";
        public const string ClientOnly = "ClientOnly";

        public const string AdminOrEngineer = "AdminOrEngineer";
        public const string AdminOrClient = "AdminOrClient";
        public const string EngineerOrClient = "EngineerOrClient";
    }
}
