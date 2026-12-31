using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MultiTenantPlatform.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class ReplaceCompanyWithTenant : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_ClientContracts_Companies_CompanyId",
                table: "ClientContracts");

            migrationBuilder.DropForeignKey(
                name: "FK_Jobs_Companies_CompanyId",
                table: "Jobs");

            migrationBuilder.DropForeignKey(
                name: "FK_Jobs_PMVisits_CompanyId_PMVisitId",
                table: "Jobs");

            migrationBuilder.DropForeignKey(
                name: "FK_MaintenanceSheets_Companies_CompanyId",
                table: "MaintenanceSheets");

            migrationBuilder.DropForeignKey(
                name: "FK_Notifications_Companies_CompanyId",
                table: "Notifications");

            migrationBuilder.DropForeignKey(
                name: "FK_PMGenerationRunItems_PMGenerationRuns_CompanyId_PMGenerationRunId",
                table: "PMGenerationRunItems");

            migrationBuilder.DropForeignKey(
                name: "FK_PMGenerationRunItems_PMVisits_CompanyId_PMVisitId",
                table: "PMGenerationRunItems");

            migrationBuilder.DropForeignKey(
                name: "FK_PMGenerationRuns_Companies_CompanyId",
                table: "PMGenerationRuns");

            migrationBuilder.DropForeignKey(
                name: "FK_PMLineAssets_PMLines_CompanyId_PMLineId",
                table: "PMLineAssets");

            migrationBuilder.DropForeignKey(
                name: "FK_PMLines_ClientContracts_CompanyId_ClientContractId",
                table: "PMLines");

            migrationBuilder.DropForeignKey(
                name: "FK_PMVisits_PMLines_CompanyId_PMLineId",
                table: "PMVisits");

            migrationBuilder.DropForeignKey(
                name: "FK_SchedulerEvents_Companies_CompanyId",
                table: "SchedulerEvents");

            migrationBuilder.DropForeignKey(
                name: "FK_Users_Companies_CompanyId",
                table: "Users");

            migrationBuilder.DropTable(
                name: "Companies");

            migrationBuilder.DropUniqueConstraint(
                name: "AK_PMVisits_CompanyId_Id",
                table: "PMVisits");

            migrationBuilder.DropUniqueConstraint(
                name: "AK_PMLines_CompanyId_Id",
                table: "PMLines");

            migrationBuilder.DropUniqueConstraint(
                name: "AK_PMGenerationRuns_CompanyId_Id",
                table: "PMGenerationRuns");

            migrationBuilder.DropUniqueConstraint(
                name: "AK_ClientContracts_CompanyId_Id",
                table: "ClientContracts");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "Users",
                newName: "TenantId");

            migrationBuilder.RenameIndex(
                name: "IX_Users_CompanyId",
                table: "Users",
                newName: "IX_Users_TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "SLAs",
                newName: "TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "SchedulerEvents",
                newName: "TenantId");

            migrationBuilder.RenameIndex(
                name: "IX_SchedulerEvents_CompanyId",
                table: "SchedulerEvents",
                newName: "IX_SchedulerEvents_TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "Products",
                newName: "TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "PMVisits",
                newName: "TenantId");

            migrationBuilder.RenameIndex(
                name: "IX_PMVisits_CompanyId_PMLineId",
                table: "PMVisits",
                newName: "IX_PMVisits_TenantId_PMLineId");

            migrationBuilder.RenameIndex(
                name: "IX_PMVisits_CompanyId_PlannedDate",
                table: "PMVisits",
                newName: "IX_PMVisits_TenantId_PlannedDate");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "PMLines",
                newName: "TenantId");

            migrationBuilder.RenameIndex(
                name: "IX_PMLines_CompanyId_ClientContractId_ExternalId",
                table: "PMLines",
                newName: "IX_PMLines_TenantId_ClientContractId_ExternalId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "PMLineAssets",
                newName: "TenantId");

            migrationBuilder.RenameIndex(
                name: "IX_PMLineAssets_CompanyId_PMLineId",
                table: "PMLineAssets",
                newName: "IX_PMLineAssets_TenantId_PMLineId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "PMGenerationRuns",
                newName: "TenantId");

            migrationBuilder.RenameIndex(
                name: "IX_PMGenerationRuns_CompanyId_Year_Month",
                table: "PMGenerationRuns",
                newName: "IX_PMGenerationRuns_TenantId_Year_Month");

            migrationBuilder.RenameIndex(
                name: "IX_PMGenerationRuns_CompanyId_StartedAt",
                table: "PMGenerationRuns",
                newName: "IX_PMGenerationRuns_TenantId_StartedAt");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "PMGenerationRunItems",
                newName: "TenantId");

            migrationBuilder.RenameIndex(
                name: "IX_PMGenerationRunItems_CompanyId_PMVisitId",
                table: "PMGenerationRunItems",
                newName: "IX_PMGenerationRunItems_TenantId_PMVisitId");

            migrationBuilder.RenameIndex(
                name: "IX_PMGenerationRunItems_CompanyId_PMGenerationRunId",
                table: "PMGenerationRunItems",
                newName: "IX_PMGenerationRunItems_TenantId_PMGenerationRunId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "Notifications",
                newName: "TenantId");

            migrationBuilder.RenameIndex(
                name: "IX_Notifications_CompanyId",
                table: "Notifications",
                newName: "IX_Notifications_TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "MaintenanceSheets",
                newName: "TenantId");

            migrationBuilder.RenameIndex(
                name: "IX_MaintenanceSheets_CompanyId",
                table: "MaintenanceSheets",
                newName: "IX_MaintenanceSheets_TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "JobTypes",
                newName: "TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "JobSubTypes",
                newName: "TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "Jobs",
                newName: "TenantId");

            migrationBuilder.RenameIndex(
                name: "IX_Jobs_CompanyId_PMVisitId",
                table: "Jobs",
                newName: "IX_Jobs_TenantId_PMVisitId");

            migrationBuilder.RenameIndex(
                name: "IX_Job_CompanyId",
                table: "Jobs",
                newName: "IX_Job_TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "JobMSs",
                newName: "TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "JobIssueAssets",
                newName: "TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "JobClosingDelay",
                newName: "TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "EngineerLocations",
                newName: "TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "Clients",
                newName: "TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "ClientContracts",
                newName: "TenantId");

            migrationBuilder.RenameIndex(
                name: "IX_ClientContracts_CompanyId_ContractRef",
                table: "ClientContracts",
                newName: "IX_ClientContracts_TenantId_ContractRef");

            migrationBuilder.RenameIndex(
                name: "IX_ClientContracts_CompanyId_ClientId",
                table: "ClientContracts",
                newName: "IX_ClientContracts_TenantId_ClientId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "Categories",
                newName: "TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "AssetTypes",
                newName: "TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "Assets",
                newName: "TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "AssetModels",
                newName: "TenantId");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "AssetManufacturers",
                newName: "TenantId");

            migrationBuilder.AddUniqueConstraint(
                name: "AK_PMVisits_TenantId_Id",
                table: "PMVisits",
                columns: new[] { "TenantId", "Id" });

            migrationBuilder.AddUniqueConstraint(
                name: "AK_PMLines_TenantId_Id",
                table: "PMLines",
                columns: new[] { "TenantId", "Id" });

            migrationBuilder.AddUniqueConstraint(
                name: "AK_PMGenerationRuns_TenantId_Id",
                table: "PMGenerationRuns",
                columns: new[] { "TenantId", "Id" });

            migrationBuilder.AddUniqueConstraint(
                name: "AK_ClientContracts_TenantId_Id",
                table: "ClientContracts",
                columns: new[] { "TenantId", "Id" });

            migrationBuilder.CreateTable(
                name: "Tenants",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Email = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Phone = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Fax = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    AddressId = table.Column<int>(type: "int", nullable: true),
                    IsSendPostWorkSurvey = table.Column<bool>(type: "bit", nullable: true),
                    IsSignatureRequired = table.Column<bool>(type: "bit", nullable: true),
                    IsResolutionRequired = table.Column<bool>(type: "bit", nullable: true),
                    ClientPortalUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    LogoFileName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    LogoUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    WebsiteUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PrimaryIndustry = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TermsAndConditions = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    VatNumber = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PaymentTerm = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Currency = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Taxable = table.Column<bool>(type: "bit", nullable: true),
                    NormalWorkingHours = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    NormalHourlyRate = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    OverTimeWorkingHours = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OvertimeHourlyRate = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    IsDeleted = table.Column<bool>(type: "bit", nullable: false),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    CreatedAt = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: false),
                    CreatedByUserId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Tenants", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Tenants_Addresses_AddressId",
                        column: x => x.AddressId,
                        principalTable: "Addresses",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateIndex(
                name: "IX_Tenants_AddressId",
                table: "Tenants",
                column: "AddressId");

            migrationBuilder.AddForeignKey(
                name: "FK_ClientContracts_Tenants_TenantId",
                table: "ClientContracts",
                column: "TenantId",
                principalTable: "Tenants",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_Jobs_PMVisits_TenantId_PMVisitId",
                table: "Jobs",
                columns: new[] { "TenantId", "PMVisitId" },
                principalTable: "PMVisits",
                principalColumns: new[] { "TenantId", "Id" });

            migrationBuilder.AddForeignKey(
                name: "FK_Jobs_Tenants_TenantId",
                table: "Jobs",
                column: "TenantId",
                principalTable: "Tenants",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_MaintenanceSheets_Tenants_TenantId",
                table: "MaintenanceSheets",
                column: "TenantId",
                principalTable: "Tenants",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Notifications_Tenants_TenantId",
                table: "Notifications",
                column: "TenantId",
                principalTable: "Tenants",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_PMGenerationRunItems_PMGenerationRuns_TenantId_PMGenerationRunId",
                table: "PMGenerationRunItems",
                columns: new[] { "TenantId", "PMGenerationRunId" },
                principalTable: "PMGenerationRuns",
                principalColumns: new[] { "TenantId", "Id" },
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_PMGenerationRunItems_PMVisits_TenantId_PMVisitId",
                table: "PMGenerationRunItems",
                columns: new[] { "TenantId", "PMVisitId" },
                principalTable: "PMVisits",
                principalColumns: new[] { "TenantId", "Id" },
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_PMGenerationRuns_Tenants_TenantId",
                table: "PMGenerationRuns",
                column: "TenantId",
                principalTable: "Tenants",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_PMLineAssets_PMLines_TenantId_PMLineId",
                table: "PMLineAssets",
                columns: new[] { "TenantId", "PMLineId" },
                principalTable: "PMLines",
                principalColumns: new[] { "TenantId", "Id" },
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_PMLines_ClientContracts_TenantId_ClientContractId",
                table: "PMLines",
                columns: new[] { "TenantId", "ClientContractId" },
                principalTable: "ClientContracts",
                principalColumns: new[] { "TenantId", "Id" },
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_PMVisits_PMLines_TenantId_PMLineId",
                table: "PMVisits",
                columns: new[] { "TenantId", "PMLineId" },
                principalTable: "PMLines",
                principalColumns: new[] { "TenantId", "Id" },
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_SchedulerEvents_Tenants_TenantId",
                table: "SchedulerEvents",
                column: "TenantId",
                principalTable: "Tenants",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Users_Tenants_TenantId",
                table: "Users",
                column: "TenantId",
                principalTable: "Tenants",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_ClientContracts_Tenants_TenantId",
                table: "ClientContracts");

            migrationBuilder.DropForeignKey(
                name: "FK_Jobs_PMVisits_TenantId_PMVisitId",
                table: "Jobs");

            migrationBuilder.DropForeignKey(
                name: "FK_Jobs_Tenants_TenantId",
                table: "Jobs");

            migrationBuilder.DropForeignKey(
                name: "FK_MaintenanceSheets_Tenants_TenantId",
                table: "MaintenanceSheets");

            migrationBuilder.DropForeignKey(
                name: "FK_Notifications_Tenants_TenantId",
                table: "Notifications");

            migrationBuilder.DropForeignKey(
                name: "FK_PMGenerationRunItems_PMGenerationRuns_TenantId_PMGenerationRunId",
                table: "PMGenerationRunItems");

            migrationBuilder.DropForeignKey(
                name: "FK_PMGenerationRunItems_PMVisits_TenantId_PMVisitId",
                table: "PMGenerationRunItems");

            migrationBuilder.DropForeignKey(
                name: "FK_PMGenerationRuns_Tenants_TenantId",
                table: "PMGenerationRuns");

            migrationBuilder.DropForeignKey(
                name: "FK_PMLineAssets_PMLines_TenantId_PMLineId",
                table: "PMLineAssets");

            migrationBuilder.DropForeignKey(
                name: "FK_PMLines_ClientContracts_TenantId_ClientContractId",
                table: "PMLines");

            migrationBuilder.DropForeignKey(
                name: "FK_PMVisits_PMLines_TenantId_PMLineId",
                table: "PMVisits");

            migrationBuilder.DropForeignKey(
                name: "FK_SchedulerEvents_Tenants_TenantId",
                table: "SchedulerEvents");

            migrationBuilder.DropForeignKey(
                name: "FK_Users_Tenants_TenantId",
                table: "Users");

            migrationBuilder.DropTable(
                name: "Tenants");

            migrationBuilder.DropUniqueConstraint(
                name: "AK_PMVisits_TenantId_Id",
                table: "PMVisits");

            migrationBuilder.DropUniqueConstraint(
                name: "AK_PMLines_TenantId_Id",
                table: "PMLines");

            migrationBuilder.DropUniqueConstraint(
                name: "AK_PMGenerationRuns_TenantId_Id",
                table: "PMGenerationRuns");

            migrationBuilder.DropUniqueConstraint(
                name: "AK_ClientContracts_TenantId_Id",
                table: "ClientContracts");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "Users",
                newName: "CompanyId");

            migrationBuilder.RenameIndex(
                name: "IX_Users_TenantId",
                table: "Users",
                newName: "IX_Users_CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "SLAs",
                newName: "CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "SchedulerEvents",
                newName: "CompanyId");

            migrationBuilder.RenameIndex(
                name: "IX_SchedulerEvents_TenantId",
                table: "SchedulerEvents",
                newName: "IX_SchedulerEvents_CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "Products",
                newName: "CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "PMVisits",
                newName: "CompanyId");

            migrationBuilder.RenameIndex(
                name: "IX_PMVisits_TenantId_PMLineId",
                table: "PMVisits",
                newName: "IX_PMVisits_CompanyId_PMLineId");

            migrationBuilder.RenameIndex(
                name: "IX_PMVisits_TenantId_PlannedDate",
                table: "PMVisits",
                newName: "IX_PMVisits_CompanyId_PlannedDate");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "PMLines",
                newName: "CompanyId");

            migrationBuilder.RenameIndex(
                name: "IX_PMLines_TenantId_ClientContractId_ExternalId",
                table: "PMLines",
                newName: "IX_PMLines_CompanyId_ClientContractId_ExternalId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "PMLineAssets",
                newName: "CompanyId");

            migrationBuilder.RenameIndex(
                name: "IX_PMLineAssets_TenantId_PMLineId",
                table: "PMLineAssets",
                newName: "IX_PMLineAssets_CompanyId_PMLineId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "PMGenerationRuns",
                newName: "CompanyId");

            migrationBuilder.RenameIndex(
                name: "IX_PMGenerationRuns_TenantId_Year_Month",
                table: "PMGenerationRuns",
                newName: "IX_PMGenerationRuns_CompanyId_Year_Month");

            migrationBuilder.RenameIndex(
                name: "IX_PMGenerationRuns_TenantId_StartedAt",
                table: "PMGenerationRuns",
                newName: "IX_PMGenerationRuns_CompanyId_StartedAt");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "PMGenerationRunItems",
                newName: "CompanyId");

            migrationBuilder.RenameIndex(
                name: "IX_PMGenerationRunItems_TenantId_PMVisitId",
                table: "PMGenerationRunItems",
                newName: "IX_PMGenerationRunItems_CompanyId_PMVisitId");

            migrationBuilder.RenameIndex(
                name: "IX_PMGenerationRunItems_TenantId_PMGenerationRunId",
                table: "PMGenerationRunItems",
                newName: "IX_PMGenerationRunItems_CompanyId_PMGenerationRunId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "Notifications",
                newName: "CompanyId");

            migrationBuilder.RenameIndex(
                name: "IX_Notifications_TenantId",
                table: "Notifications",
                newName: "IX_Notifications_CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "MaintenanceSheets",
                newName: "CompanyId");

            migrationBuilder.RenameIndex(
                name: "IX_MaintenanceSheets_TenantId",
                table: "MaintenanceSheets",
                newName: "IX_MaintenanceSheets_CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "JobTypes",
                newName: "CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "JobSubTypes",
                newName: "CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "Jobs",
                newName: "CompanyId");

            migrationBuilder.RenameIndex(
                name: "IX_Jobs_TenantId_PMVisitId",
                table: "Jobs",
                newName: "IX_Jobs_CompanyId_PMVisitId");

            migrationBuilder.RenameIndex(
                name: "IX_Job_TenantId",
                table: "Jobs",
                newName: "IX_Job_CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "JobMSs",
                newName: "CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "JobIssueAssets",
                newName: "CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "JobClosingDelay",
                newName: "CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "EngineerLocations",
                newName: "CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "Clients",
                newName: "CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "ClientContracts",
                newName: "CompanyId");

            migrationBuilder.RenameIndex(
                name: "IX_ClientContracts_TenantId_ContractRef",
                table: "ClientContracts",
                newName: "IX_ClientContracts_CompanyId_ContractRef");

            migrationBuilder.RenameIndex(
                name: "IX_ClientContracts_TenantId_ClientId",
                table: "ClientContracts",
                newName: "IX_ClientContracts_CompanyId_ClientId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "Categories",
                newName: "CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "AssetTypes",
                newName: "CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "Assets",
                newName: "CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "AssetModels",
                newName: "CompanyId");

            migrationBuilder.RenameColumn(
                name: "TenantId",
                table: "AssetManufacturers",
                newName: "CompanyId");

            migrationBuilder.AddUniqueConstraint(
                name: "AK_PMVisits_CompanyId_Id",
                table: "PMVisits",
                columns: new[] { "CompanyId", "Id" });

            migrationBuilder.AddUniqueConstraint(
                name: "AK_PMLines_CompanyId_Id",
                table: "PMLines",
                columns: new[] { "CompanyId", "Id" });

            migrationBuilder.AddUniqueConstraint(
                name: "AK_PMGenerationRuns_CompanyId_Id",
                table: "PMGenerationRuns",
                columns: new[] { "CompanyId", "Id" });

            migrationBuilder.AddUniqueConstraint(
                name: "AK_ClientContracts_CompanyId_Id",
                table: "ClientContracts",
                columns: new[] { "CompanyId", "Id" });

            migrationBuilder.CreateTable(
                name: "Companies",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    AddressId = table.Column<int>(type: "int", nullable: true),
                    ClientPortalUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CreatedAt = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: false),
                    CreatedByUserId = table.Column<int>(type: "int", nullable: true),
                    Currency = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Email = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Fax = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    IsDeleted = table.Column<bool>(type: "bit", nullable: false),
                    IsResolutionRequired = table.Column<bool>(type: "bit", nullable: true),
                    IsSendPostWorkSurvey = table.Column<bool>(type: "bit", nullable: true),
                    IsSignatureRequired = table.Column<bool>(type: "bit", nullable: true),
                    LogoFileName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    LogoUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Name = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    NormalHourlyRate = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    NormalWorkingHours = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OverTimeWorkingHours = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OvertimeHourlyRate = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    PaymentTerm = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Phone = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PrimaryIndustry = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Taxable = table.Column<bool>(type: "bit", nullable: true),
                    TermsAndConditions = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    VatNumber = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    WebsiteUrl = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Companies", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Companies_Addresses_AddressId",
                        column: x => x.AddressId,
                        principalTable: "Addresses",
                        principalColumn: "Id");
                });

            migrationBuilder.InsertData(
                table: "Companies",
                columns: new[] { "Id", "AddressId", "ClientPortalUrl", "CreatedAt", "CreatedByUserId", "Currency", "Email", "Fax", "IsActive", "IsDeleted", "IsResolutionRequired", "IsSendPostWorkSurvey", "IsSignatureRequired", "LogoFileName", "LogoUrl", "Name", "NormalHourlyRate", "NormalWorkingHours", "OverTimeWorkingHours", "OvertimeHourlyRate", "PaymentTerm", "Phone", "PrimaryIndustry", "Taxable", "TermsAndConditions", "VatNumber", "WebsiteUrl" },
                values: new object[] { 1, null, null, new DateTimeOffset(new DateTime(2026, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), null, null, "support@MultiTenantPlatform.com", null, true, false, false, false, false, null, null, "MultiTenantPlatform", null, null, null, null, null, null, null, false, null, null, null });

            migrationBuilder.CreateIndex(
                name: "IX_Companies_AddressId",
                table: "Companies",
                column: "AddressId");

            migrationBuilder.AddForeignKey(
                name: "FK_ClientContracts_Companies_CompanyId",
                table: "ClientContracts",
                column: "CompanyId",
                principalTable: "Companies",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_Jobs_Companies_CompanyId",
                table: "Jobs",
                column: "CompanyId",
                principalTable: "Companies",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Jobs_PMVisits_CompanyId_PMVisitId",
                table: "Jobs",
                columns: new[] { "CompanyId", "PMVisitId" },
                principalTable: "PMVisits",
                principalColumns: new[] { "CompanyId", "Id" });

            migrationBuilder.AddForeignKey(
                name: "FK_MaintenanceSheets_Companies_CompanyId",
                table: "MaintenanceSheets",
                column: "CompanyId",
                principalTable: "Companies",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Notifications_Companies_CompanyId",
                table: "Notifications",
                column: "CompanyId",
                principalTable: "Companies",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_PMGenerationRunItems_PMGenerationRuns_CompanyId_PMGenerationRunId",
                table: "PMGenerationRunItems",
                columns: new[] { "CompanyId", "PMGenerationRunId" },
                principalTable: "PMGenerationRuns",
                principalColumns: new[] { "CompanyId", "Id" },
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_PMGenerationRunItems_PMVisits_CompanyId_PMVisitId",
                table: "PMGenerationRunItems",
                columns: new[] { "CompanyId", "PMVisitId" },
                principalTable: "PMVisits",
                principalColumns: new[] { "CompanyId", "Id" },
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_PMGenerationRuns_Companies_CompanyId",
                table: "PMGenerationRuns",
                column: "CompanyId",
                principalTable: "Companies",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_PMLineAssets_PMLines_CompanyId_PMLineId",
                table: "PMLineAssets",
                columns: new[] { "CompanyId", "PMLineId" },
                principalTable: "PMLines",
                principalColumns: new[] { "CompanyId", "Id" },
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_PMLines_ClientContracts_CompanyId_ClientContractId",
                table: "PMLines",
                columns: new[] { "CompanyId", "ClientContractId" },
                principalTable: "ClientContracts",
                principalColumns: new[] { "CompanyId", "Id" },
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_PMVisits_PMLines_CompanyId_PMLineId",
                table: "PMVisits",
                columns: new[] { "CompanyId", "PMLineId" },
                principalTable: "PMLines",
                principalColumns: new[] { "CompanyId", "Id" },
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_SchedulerEvents_Companies_CompanyId",
                table: "SchedulerEvents",
                column: "CompanyId",
                principalTable: "Companies",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Users_Companies_CompanyId",
                table: "Users",
                column: "CompanyId",
                principalTable: "Companies",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
