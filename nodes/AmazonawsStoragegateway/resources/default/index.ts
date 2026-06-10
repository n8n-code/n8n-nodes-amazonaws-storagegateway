import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Activate Gateway",
					"value": "Activate Gateway",
					"action": "Activate Gateway",
					"description": "<p>Activates the gateway you previously deployed on your host. In the activation process, you specify information such as the Amazon Web Services Region that you want to use for storing snapshots or tapes, the time zone for scheduled snapshots the gateway snapshot schedule window, an activation key, and a name for your gateway. The activation process also associates your gateway with your account. For more information, see <a>UpdateGatewayInformation</a>.</p> <note> <p>You must turn on the gateway VM before you can activate your gateway.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.ActivateGateway"
						}
					}
				},
				{
					"name": "Add Cache",
					"value": "Add Cache",
					"action": "Add Cache",
					"description": "<p>Configures one or more gateway local disks as cache for a gateway. This operation is only supported in the cached volume, tape, and file gateway type (see <a href=\"https://docs.aws.amazon.com/storagegateway/latest/userguide/StorageGatewayConcepts.html\">How Storage Gateway works (architecture)</a>.</p> <p>In the request, you specify the gateway Amazon Resource Name (ARN) to which you want to add cache, and one or more disk IDs that you want to configure as cache.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.AddCache"
						}
					}
				},
				{
					"name": "Add Tags To Resource",
					"value": "Add Tags To Resource",
					"action": "Add Tags To Resource",
					"description": "<p>Adds one or more tags to the specified resource. You use tags to add metadata to resources, which you can use to categorize these resources. For example, you can categorize resources by purpose, owner, environment, or team. Each tag consists of a key and a value, which you define. You can add tags to the following Storage Gateway resources:</p> <ul> <li> <p>Storage gateways of all types</p> </li> <li> <p>Storage volumes</p> </li> <li> <p>Virtual tapes</p> </li> <li> <p>NFS and SMB file shares</p> </li> <li> <p>File System associations</p> </li> </ul> <p>You can create a maximum of 50 tags for each resource. Virtual tapes and storage volumes that are recovered to a new gateway maintain their tags.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.AddTagsToResource"
						}
					}
				},
				{
					"name": "Add Upload Buffer",
					"value": "Add Upload Buffer",
					"action": "Add Upload Buffer",
					"description": "<p>Configures one or more gateway local disks as upload buffer for a specified gateway. This operation is supported for the stored volume, cached volume, and tape gateway types.</p> <p>In the request, you specify the gateway Amazon Resource Name (ARN) to which you want to add upload buffer, and one or more disk IDs that you want to configure as upload buffer.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer"
						}
					}
				},
				{
					"name": "Add Working Storage",
					"value": "Add Working Storage",
					"action": "Add Working Storage",
					"description": "<p>Configures one or more gateway local disks as working storage for a gateway. This operation is only supported in the stored volume gateway type. This operation is deprecated in cached volume API version 20120630. Use <a>AddUploadBuffer</a> instead.</p> <note> <p>Working storage is also referred to as upload buffer. You can also use the <a>AddUploadBuffer</a> operation to add upload buffer to a stored volume gateway.</p> </note> <p>In the request, you specify the gateway Amazon Resource Name (ARN) to which you want to add working storage, and one or more disk IDs that you want to configure as working storage.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage"
						}
					}
				},
				{
					"name": "Assign Tape Pool",
					"value": "Assign Tape Pool",
					"action": "Assign Tape Pool",
					"description": "Assigns a tape to a tape pool for archiving. The tape assigned to a pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the S3 storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.AssignTapePool"
						}
					}
				},
				{
					"name": "Associate File System",
					"value": "Associate File System",
					"action": "Associate File System",
					"description": "Associate an Amazon FSx file system with the FSx File Gateway. After the association process is complete, the file shares on the Amazon FSx file system are available for access through the gateway. This operation only supports the FSx File Gateway type.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem"
						}
					}
				},
				{
					"name": "Attach Volume",
					"value": "Attach Volume",
					"action": "Attach Volume",
					"description": "Connects a volume to an iSCSI connection and then attaches the volume to the specified gateway. Detaching and attaching a volume enables you to recover your data from one gateway to a different gateway without creating a snapshot. It also makes it easier to move your volumes from an on-premises gateway to a gateway hosted on an Amazon EC2 instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.AttachVolume"
						}
					}
				},
				{
					"name": "Cancel Archival",
					"value": "Cancel Archival",
					"action": "Cancel Archival",
					"description": "Cancels archiving of a virtual tape to the virtual tape shelf (VTS) after the archiving process is initiated. This operation is only supported in the tape gateway type.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.CancelArchival"
						}
					}
				},
				{
					"name": "Cancel Retrieval",
					"value": "Cancel Retrieval",
					"action": "Cancel Retrieval",
					"description": "Cancels retrieval of a virtual tape from the virtual tape shelf (VTS) to a gateway after the retrieval process is initiated. The virtual tape is returned to the VTS. This operation is only supported in the tape gateway type.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.CancelRetrieval"
						}
					}
				},
				{
					"name": "Create Cachedi SCSI Volume",
					"value": "Create Cachedi SCSI Volume",
					"action": "Create Cachedi SCSI Volume",
					"description": "<p>Creates a cached volume on a specified cached volume gateway. This operation is only supported in the cached volume gateway type.</p> <note> <p>Cache storage must be allocated to the gateway before you can create a cached volume. Use the <a>AddCache</a> operation to add cache storage to a gateway.</p> </note> <p>In the request, you must specify the gateway, size of the volume in bytes, the iSCSI target name, an IP address on which to expose the target, and a unique client token. In response, the gateway creates the volume and returns information about it. This information includes the volume Amazon Resource Name (ARN), its size, and the iSCSI target ARN that initiators can use to connect to the volume target.</p> <p>Optionally, you can provide the ARN for an existing volume as the <code>SourceVolumeARN</code> for this cached volume, which creates an exact copy of the existing volume’s latest recovery point. The <code>VolumeSizeInBytes</code> value must be equal to or larger than the size of the copied volume, in bytes.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.CreateCachediSCSIVolume"
						}
					}
				},
				{
					"name": "Create NFS File Share",
					"value": "Create NFS File Share",
					"action": "Create NFS File Share",
					"description": "<p>Creates a Network File System (NFS) file share on an existing S3 File Gateway. In Storage Gateway, a file share is a file system mount point backed by Amazon S3 cloud storage. Storage Gateway exposes file shares using an NFS interface. This operation is only supported for S3 File Gateways.</p> <important> <p>S3 File gateway requires Security Token Service (Amazon Web Services STS) to be activated to enable you to create a file share. Make sure Amazon Web Services STS is activated in the Amazon Web Services Region you are creating your S3 File Gateway in. If Amazon Web Services STS is not activated in the Amazon Web Services Region, activate it. For information about how to activate Amazon Web Services STS, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html\">Activating and deactivating Amazon Web Services STS in an Amazon Web Services Region</a> in the <i>Identity and Access Management User Guide</i>.</p> <p>S3 File Gateways do not support creating hard or symbolic links on a file share.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.CreateNFSFileShare"
						}
					}
				},
				{
					"name": "Create SMB File Share",
					"value": "Create SMB File Share",
					"action": "Create SMB File Share",
					"description": "<p>Creates a Server Message Block (SMB) file share on an existing S3 File Gateway. In Storage Gateway, a file share is a file system mount point backed by Amazon S3 cloud storage. Storage Gateway exposes file shares using an SMB interface. This operation is only supported for S3 File Gateways.</p> <important> <p>S3 File Gateways require Security Token Service (Amazon Web Services STS) to be activated to enable you to create a file share. Make sure that Amazon Web Services STS is activated in the Amazon Web Services Region you are creating your S3 File Gateway in. If Amazon Web Services STS is not activated in this Amazon Web Services Region, activate it. For information about how to activate Amazon Web Services STS, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html\">Activating and deactivating Amazon Web Services STS in an Amazon Web Services Region</a> in the <i>Identity and Access Management User Guide</i>.</p> <p>File gateways don't support creating hard or symbolic links on a file share.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.CreateSMBFileShare"
						}
					}
				},
				{
					"name": "Create Snapshot",
					"value": "Create Snapshot",
					"action": "Create Snapshot",
					"description": "<p>Initiates a snapshot of a volume.</p> <p>Storage Gateway provides the ability to back up point-in-time snapshots of your data to Amazon Simple Storage (Amazon S3) for durable off-site recovery, and also import the data to an Amazon Elastic Block Store (EBS) volume in Amazon Elastic Compute Cloud (EC2). You can take snapshots of your gateway volume on a scheduled or ad hoc basis. This API enables you to take an ad hoc snapshot. For more information, see <a href=\"https://docs.aws.amazon.com/storagegateway/latest/userguide/managing-volumes.html#SchedulingSnapshot\">Editing a snapshot schedule</a>.</p> <p>In the <code>CreateSnapshot</code> request, you identify the volume by providing its Amazon Resource Name (ARN). You must also provide description for the snapshot. When Storage Gateway takes the snapshot of specified volume, the snapshot and description appears in the Storage Gateway console. In response, Storage Gateway returns you a snapshot ID. You can use this snapshot ID to check the snapshot progress or later use it when you want to create a volume from a snapshot. This operation is only supported in stored and cached volume gateway type.</p> <note> <p>To list or delete a snapshot, you must use the Amazon EC2 API. For more information, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeSnapshots.html\">DescribeSnapshots</a> or <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DeleteSnapshot.html\">DeleteSnapshot</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.</p> </note> <important> <p>Volume and snapshot IDs are changing to a longer length ID format. For more information, see the important note on the <a href=\"https://docs.aws.amazon.com/storagegateway/latest/APIReference/Welcome.html\">Welcome</a> page.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.CreateSnapshot"
						}
					}
				},
				{
					"name": "Create Snapshot From Volume Recovery Point",
					"value": "Create Snapshot From Volume Recovery Point",
					"action": "Create Snapshot From Volume Recovery Point",
					"description": "<p>Initiates a snapshot of a gateway from a volume recovery point. This operation is only supported in the cached volume gateway type.</p> <p>A volume recovery point is a point in time at which all data of the volume is consistent and from which you can create a snapshot. To get a list of volume recovery point for cached volume gateway, use <a>ListVolumeRecoveryPoints</a>.</p> <p>In the <code>CreateSnapshotFromVolumeRecoveryPoint</code> request, you identify the volume by providing its Amazon Resource Name (ARN). You must also provide a description for the snapshot. When the gateway takes a snapshot of the specified volume, the snapshot and its description appear in the Storage Gateway console. In response, the gateway returns you a snapshot ID. You can use this snapshot ID to check the snapshot progress or later use it when you want to create a volume from a snapshot.</p> <note> <p>To list or delete a snapshot, you must use the Amazon EC2 API. For more information, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeSnapshots.html\">DescribeSnapshots</a> or <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DeleteSnapshot.html\">DeleteSnapshot</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint"
						}
					}
				},
				{
					"name": "Create Storedi SCSI Volume",
					"value": "Create Storedi SCSI Volume",
					"action": "Create Storedi SCSI Volume",
					"description": "<p>Creates a volume on a specified gateway. This operation is only supported in the stored volume gateway type.</p> <p>The size of the volume to create is inferred from the disk size. You can choose to preserve existing data on the disk, create volume from an existing snapshot, or create an empty volume. If you choose to create an empty gateway volume, then any existing data on the disk is erased.</p> <p>In the request, you must specify the gateway and the disk information on which you are creating the volume. In response, the gateway creates the volume and returns volume information such as the volume Amazon Resource Name (ARN), its size, and the iSCSI target ARN that initiators can use to connect to the volume target.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume"
						}
					}
				},
				{
					"name": "Create Tape Pool",
					"value": "Create Tape Pool",
					"action": "Create Tape Pool",
					"description": "Creates a new custom tape pool. You can use custom tape pool to enable tape retention lock on tapes that are archived in the custom pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.CreateTapePool"
						}
					}
				},
				{
					"name": "Create Tape With Barcode",
					"value": "Create Tape With Barcode",
					"action": "Create Tape With Barcode",
					"description": "<p>Creates a virtual tape by using your own barcode. You write data to the virtual tape and then archive the tape. A barcode is unique and cannot be reused if it has already been used on a tape. This applies to barcodes used on deleted tapes. This operation is only supported in the tape gateway type.</p> <note> <p>Cache storage must be allocated to the gateway before you can create a virtual tape. Use the <a>AddCache</a> operation to add cache storage to a gateway.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.CreateTapeWithBarcode"
						}
					}
				},
				{
					"name": "Create Tapes",
					"value": "Create Tapes",
					"action": "Create Tapes",
					"description": "<p>Creates one or more virtual tapes. You write data to the virtual tapes and then archive the tapes. This operation is only supported in the tape gateway type.</p> <note> <p>Cache storage must be allocated to the gateway before you can create virtual tapes. Use the <a>AddCache</a> operation to add cache storage to a gateway.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.CreateTapes"
						}
					}
				},
				{
					"name": "Delete Automatic Tape Creation Policy",
					"value": "Delete Automatic Tape Creation Policy",
					"action": "Delete Automatic Tape Creation Policy",
					"description": "Deletes the automatic tape creation policy of a gateway. If you delete this policy, new virtual tapes must be created manually. Use the Amazon Resource Name (ARN) of the gateway in your request to remove the policy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy"
						}
					}
				},
				{
					"name": "Delete Bandwidth Rate Limit",
					"value": "Delete Bandwidth Rate Limit",
					"action": "Delete Bandwidth Rate Limit",
					"description": "Deletes the bandwidth rate limits of a gateway. You can delete either the upload and download bandwidth rate limit, or you can delete both. If you delete only one of the limits, the other limit remains unchanged. To specify which gateway to work with, use the Amazon Resource Name (ARN) of the gateway in your request. This operation is supported only for the stored volume, cached volume, and tape gateway types.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit"
						}
					}
				},
				{
					"name": "Delete Chap Credentials",
					"value": "Delete Chap Credentials",
					"action": "Delete Chap Credentials",
					"description": "Deletes Challenge-Handshake Authentication Protocol (CHAP) credentials for a specified iSCSI target and initiator pair. This operation is supported in volume and tape gateway types.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials"
						}
					}
				},
				{
					"name": "Delete File Share",
					"value": "Delete File Share",
					"action": "Delete File Share",
					"description": "Deletes a file share from an S3 File Gateway. This operation is only supported for S3 File Gateways.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DeleteFileShare"
						}
					}
				},
				{
					"name": "Delete Gateway",
					"value": "Delete Gateway",
					"action": "Delete Gateway",
					"description": "<p>Deletes a gateway. To specify which gateway to delete, use the Amazon Resource Name (ARN) of the gateway in your request. The operation deletes the gateway; however, it does not delete the gateway virtual machine (VM) from your host computer.</p> <p>After you delete a gateway, you cannot reactivate it. Completed snapshots of the gateway volumes are not deleted upon deleting the gateway, however, pending snapshots will not complete. After you delete a gateway, your next step is to remove it from your environment.</p> <important> <p>You no longer pay software charges after the gateway is deleted; however, your existing Amazon EBS snapshots persist and you will continue to be billed for these snapshots. You can choose to remove all remaining Amazon EBS snapshots by canceling your Amazon EC2 subscription.  If you prefer not to cancel your Amazon EC2 subscription, you can delete your snapshots using the Amazon EC2 console. For more information, see the <a href=\"http://aws.amazon.com/storagegateway\">Storage Gateway detail page</a>.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DeleteGateway"
						}
					}
				},
				{
					"name": "Delete Snapshot Schedule",
					"value": "Delete Snapshot Schedule",
					"action": "Delete Snapshot Schedule",
					"description": "<p>Deletes a snapshot of a volume.</p> <p>You can take snapshots of your gateway volumes on a scheduled or ad hoc basis. This API action enables you to delete a snapshot schedule for a volume. For more information, see <a href=\"https://docs.aws.amazon.com/storagegateway/latest/userguide/backing-up-volumes.html\">Backing up your volumes</a>. In the <code>DeleteSnapshotSchedule</code> request, you identify the volume by providing its Amazon Resource Name (ARN). This operation is only supported for cached volume gateway types.</p> <note> <p>To list or delete a snapshot, you must use the Amazon EC2 API. For more information, go to <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeSnapshots.html\">DescribeSnapshots</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DeleteSnapshotSchedule"
						}
					}
				},
				{
					"name": "Delete Tape",
					"value": "Delete Tape",
					"action": "Delete Tape",
					"description": "Deletes the specified virtual tape. This operation is only supported in the tape gateway type.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DeleteTape"
						}
					}
				},
				{
					"name": "Delete Tape Archive",
					"value": "Delete Tape Archive",
					"action": "Delete Tape Archive",
					"description": "Deletes the specified virtual tape from the virtual tape shelf (VTS). This operation is only supported in the tape gateway type.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive"
						}
					}
				},
				{
					"name": "Delete Tape Pool",
					"value": "Delete Tape Pool",
					"action": "Delete Tape Pool",
					"description": "Delete a custom tape pool. A custom tape pool can only be deleted if there are no tapes in the pool and if there are no automatic tape creation policies that reference the custom tape pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DeleteTapePool"
						}
					}
				},
				{
					"name": "Delete Volume",
					"value": "Delete Volume",
					"action": "Delete Volume",
					"description": "<p>Deletes the specified storage volume that you previously created using the <a>CreateCachediSCSIVolume</a> or <a>CreateStorediSCSIVolume</a> API. This operation is only supported in the cached volume and stored volume types. For stored volume gateways, the local disk that was configured as the storage volume is not deleted. You can reuse the local disk to create another storage volume.</p> <p>Before you delete a volume, make sure there are no iSCSI connections to the volume you are deleting. You should also make sure there is no snapshot in progress. You can use the Amazon Elastic Compute Cloud (Amazon EC2) API to query snapshots on the volume you are deleting and check the snapshot status. For more information, go to <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/APIReference/ApiReference-query-DescribeSnapshots.html\">DescribeSnapshots</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.</p> <p>In the request, you must provide the Amazon Resource Name (ARN) of the storage volume you want to delete.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DeleteVolume"
						}
					}
				},
				{
					"name": "Describe Availability Monitor Test",
					"value": "Describe Availability Monitor Test",
					"action": "Describe Availability Monitor Test",
					"description": "Returns information about the most recent high availability monitoring test that was performed on the host in a cluster. If a test isn't performed, the status and start time in the response would be null.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest"
						}
					}
				},
				{
					"name": "Describe Bandwidth Rate Limit",
					"value": "Describe Bandwidth Rate Limit",
					"action": "Describe Bandwidth Rate Limit",
					"description": "<p>Returns the bandwidth rate limits of a gateway. By default, these limits are not set, which means no bandwidth rate limiting is in effect. This operation is supported only for the stored volume, cached volume, and tape gateway types. To describe bandwidth rate limits for S3 file gateways, use <a>DescribeBandwidthRateLimitSchedule</a>.</p> <p>This operation returns a value for a bandwidth rate limit only if the limit is set. If no limits are set for the gateway, then this operation returns only the gateway ARN in the response body. To specify which gateway to describe, use the Amazon Resource Name (ARN) of the gateway in your request.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimit"
						}
					}
				},
				{
					"name": "Describe Bandwidth Rate Limit Schedule",
					"value": "Describe Bandwidth Rate Limit Schedule",
					"action": "Describe Bandwidth Rate Limit Schedule",
					"description": "<p> Returns information about the bandwidth rate limit schedule of a gateway. By default, gateways do not have bandwidth rate limit schedules, which means no bandwidth rate limiting is in effect. This operation is supported only for volume, tape and S3 file gateways. FSx file gateways do not support bandwidth rate limits.</p> <p>This operation returns information about a gateway's bandwidth rate limit schedule. A bandwidth rate limit schedule consists of one or more bandwidth rate limit intervals. A bandwidth rate limit interval defines a period of time on one or more days of the week, during which bandwidth rate limits are specified for uploading, downloading, or both. </p> <p> A bandwidth rate limit interval consists of one or more days of the week, a start hour and minute, an ending hour and minute, and bandwidth rate limits for uploading and downloading </p> <p> If no bandwidth rate limit schedule intervals are set for the gateway, this operation returns an empty response. To specify which gateway to describe, use the Amazon Resource Name (ARN) of the gateway in your request.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule"
						}
					}
				},
				{
					"name": "Describe Cache",
					"value": "Describe Cache",
					"action": "Describe Cache",
					"description": "<p>Returns information about the cache of a gateway. This operation is only supported in the cached volume, tape, and file gateway types.</p> <p>The response includes disk IDs that are configured as cache, and it includes the amount of cache allocated and used.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeCache"
						}
					}
				},
				{
					"name": "Describe Cachedi SCSI Volumes",
					"value": "Describe Cachedi SCSI Volumes",
					"action": "Describe Cachedi SCSI Volumes",
					"description": "<p>Returns a description of the gateway volumes specified in the request. This operation is only supported in the cached volume gateway types.</p> <p>The list of gateway volumes in the request must be from one gateway. In the response, Storage Gateway returns volume information sorted by volume Amazon Resource Name (ARN).</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes"
						}
					}
				},
				{
					"name": "Describe Chap Credentials",
					"value": "Describe Chap Credentials",
					"action": "Describe Chap Credentials",
					"description": "Returns an array of Challenge-Handshake Authentication Protocol (CHAP) credentials information for a specified iSCSI target, one for each target-initiator pair. This operation is supported in the volume and tape gateway types.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials"
						}
					}
				},
				{
					"name": "Describe File System Associations",
					"value": "Describe File System Associations",
					"action": "Describe File System Associations",
					"description": "Gets the file system association information. This operation is only supported for FSx File Gateways.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations"
						}
					}
				},
				{
					"name": "Describe Gateway Information",
					"value": "Describe Gateway Information",
					"action": "Describe Gateway Information",
					"description": "Returns metadata about a gateway such as its name, network interfaces, configured time zone, and the state (whether the gateway is running or not). To specify which gateway to describe, use the Amazon Resource Name (ARN) of the gateway in your request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation"
						}
					}
				},
				{
					"name": "Describe Maintenance Start Time",
					"value": "Describe Maintenance Start Time",
					"action": "Describe Maintenance Start Time",
					"description": "Returns your gateway's weekly maintenance start time including the day and time of the week. Note that values are in terms of the gateway's time zone.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime"
						}
					}
				},
				{
					"name": "Describe NFS File Shares",
					"value": "Describe NFS File Shares",
					"action": "Describe NFS File Shares",
					"description": "Gets a description for one or more Network File System (NFS) file shares from an S3 File Gateway. This operation is only supported for S3 File Gateways.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares"
						}
					}
				},
				{
					"name": "Describe SMB File Shares",
					"value": "Describe SMB File Shares",
					"action": "Describe SMB File Shares",
					"description": "Gets a description for one or more Server Message Block (SMB) file shares from a S3 File Gateway. This operation is only supported for S3 File Gateways.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares"
						}
					}
				},
				{
					"name": "Describe SMB Settings",
					"value": "Describe SMB Settings",
					"action": "Describe SMB Settings",
					"description": "Gets a description of a Server Message Block (SMB) file share settings from a file gateway. This operation is only supported for file gateways.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings"
						}
					}
				},
				{
					"name": "Describe Snapshot Schedule",
					"value": "Describe Snapshot Schedule",
					"action": "Describe Snapshot Schedule",
					"description": "Describes the snapshot schedule for the specified gateway volume. The snapshot schedule information includes intervals at which snapshots are automatically initiated on the volume. This operation is only supported in the cached volume and stored volume types.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule"
						}
					}
				},
				{
					"name": "Describe Storedi SCSI Volumes",
					"value": "Describe Storedi SCSI Volumes",
					"action": "Describe Storedi SCSI Volumes",
					"description": "Returns the description of the gateway volumes specified in the request. The list of gateway volumes in the request must be from one gateway. In the response, Storage Gateway returns volume information sorted by volume ARNs. This operation is only supported in stored volume gateway type.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes"
						}
					}
				},
				{
					"name": "Describe Tape Archives",
					"value": "Describe Tape Archives",
					"action": "Describe Tape Archives",
					"description": "<p>Returns a description of specified virtual tapes in the virtual tape shelf (VTS). This operation is only supported in the tape gateway type.</p> <p>If a specific <code>TapeARN</code> is not specified, Storage Gateway returns a description of all virtual tapes found in the VTS associated with your account.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives"
						}
					}
				},
				{
					"name": "Describe Tape Recovery Points",
					"value": "Describe Tape Recovery Points",
					"action": "Describe Tape Recovery Points",
					"description": "<p>Returns a list of virtual tape recovery points that are available for the specified tape gateway.</p> <p>A recovery point is a point-in-time view of a virtual tape at which all the data on the virtual tape is consistent. If your gateway crashes, virtual tapes that have recovery points can be recovered to a new gateway. This operation is only supported in the tape gateway type.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints"
						}
					}
				},
				{
					"name": "Describe Tapes",
					"value": "Describe Tapes",
					"action": "Describe Tapes",
					"description": "Returns a description of the specified Amazon Resource Name (ARN) of virtual tapes. If a <code>TapeARN</code> is not specified, returns a description of all virtual tapes associated with the specified gateway. This operation is only supported in the tape gateway type.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeTapes"
						}
					}
				},
				{
					"name": "Describe Upload Buffer",
					"value": "Describe Upload Buffer",
					"action": "Describe Upload Buffer",
					"description": "<p>Returns information about the upload buffer of a gateway. This operation is supported for the stored volume, cached volume, and tape gateway types.</p> <p>The response includes disk IDs that are configured as upload buffer space, and it includes the amount of upload buffer space allocated and used.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer"
						}
					}
				},
				{
					"name": "Describe VTL Devices",
					"value": "Describe VTL Devices",
					"action": "Describe VTL Devices",
					"description": "<p>Returns a description of virtual tape library (VTL) devices for the specified tape gateway. In the response, Storage Gateway returns VTL device information.</p> <p>This operation is only supported in the tape gateway type.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices"
						}
					}
				},
				{
					"name": "Describe Working Storage",
					"value": "Describe Working Storage",
					"action": "Describe Working Storage",
					"description": "<p>Returns information about the working storage of a gateway. This operation is only supported in the stored volumes gateway type. This operation is deprecated in cached volumes API version (20120630). Use DescribeUploadBuffer instead.</p> <note> <p>Working storage is also referred to as upload buffer. You can also use the DescribeUploadBuffer operation to add upload buffer to a stored volume gateway.</p> </note> <p>The response includes disk IDs that are configured as working storage, and it includes the amount of working storage allocated and used.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage"
						}
					}
				},
				{
					"name": "Detach Volume",
					"value": "Detach Volume",
					"action": "Detach Volume",
					"description": "Disconnects a volume from an iSCSI connection and then detaches the volume from the specified gateway. Detaching and attaching a volume enables you to recover your data from one gateway to a different gateway without creating a snapshot. It also makes it easier to move your volumes from an on-premises gateway to a gateway hosted on an Amazon EC2 instance. This operation is only supported in the volume gateway type.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DetachVolume"
						}
					}
				},
				{
					"name": "Disable Gateway",
					"value": "Disable Gateway",
					"action": "Disable Gateway",
					"description": "<p>Disables a tape gateway when the gateway is no longer functioning. For example, if your gateway VM is damaged, you can disable the gateway so you can recover virtual tapes.</p> <p>Use this operation for a tape gateway that is not reachable or not functioning. This operation is only supported in the tape gateway type.</p> <important> <p>After a gateway is disabled, it cannot be enabled.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DisableGateway"
						}
					}
				},
				{
					"name": "Disassociate File System",
					"value": "Disassociate File System",
					"action": "Disassociate File System",
					"description": "Disassociates an Amazon FSx file system from the specified gateway. After the disassociation process finishes, the gateway can no longer access the Amazon FSx file system. This operation is only supported in the FSx File Gateway type.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem"
						}
					}
				},
				{
					"name": "Join Domain",
					"value": "Join Domain",
					"action": "Join Domain",
					"description": "Adds a file gateway to an Active Directory domain. This operation is only supported for file gateways that support the SMB file protocol.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.JoinDomain"
						}
					}
				},
				{
					"name": "List Automatic Tape Creation Policies",
					"value": "List Automatic Tape Creation Policies",
					"action": "List Automatic Tape Creation Policies",
					"description": "<p>Lists the automatic tape creation policies for a gateway. If there are no automatic tape creation policies for the gateway, it returns an empty list.</p> <p>This operation is only supported for tape gateways.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies"
						}
					}
				},
				{
					"name": "List File Shares",
					"value": "List File Shares",
					"action": "List File Shares",
					"description": "Gets a list of the file shares for a specific S3 File Gateway, or the list of file shares that belong to the calling user account. This operation is only supported for S3 File Gateways.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.ListFileShares"
						}
					}
				},
				{
					"name": "List File System Associations",
					"value": "List File System Associations",
					"action": "List File System Associations",
					"description": "Gets a list of <code>FileSystemAssociationSummary</code> objects. Each object contains a summary of a file system association. This operation is only supported for FSx File Gateways.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations"
						}
					}
				},
				{
					"name": "List Gateways",
					"value": "List Gateways",
					"action": "List Gateways",
					"description": "<p>Lists gateways owned by an Amazon Web Services account in an Amazon Web Services Region specified in the request. The returned list is ordered by gateway Amazon Resource Name (ARN).</p> <p>By default, the operation returns a maximum of 100 gateways. This operation supports pagination that allows you to optionally reduce the number of gateways returned in a response.</p> <p>If you have more gateways than are returned in a response (that is, the response returns only a truncated list of your gateways), the response contains a marker that you can specify in your next request to fetch the next page of gateways.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.ListGateways"
						}
					}
				},
				{
					"name": "List Local Disks",
					"value": "List Local Disks",
					"action": "List Local Disks",
					"description": "<p>Returns a list of the gateway's local disks. To specify which gateway to describe, you use the Amazon Resource Name (ARN) of the gateway in the body of the request.</p> <p>The request returns a list of all disks, specifying which are configured as working storage, cache storage, or stored volume or not configured at all. The response includes a <code>DiskStatus</code> field. This field can have a value of present (the disk is available to use), missing (the disk is no longer connected to the gateway), or mismatch (the disk node is occupied by a disk that has incorrect metadata or the disk content is corrupted).</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.ListLocalDisks"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Lists the tags that have been added to the specified resource. This operation is supported in storage gateways of all types.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.ListTagsForResource"
						}
					}
				},
				{
					"name": "List Tape Pools",
					"value": "List Tape Pools",
					"action": "List Tape Pools",
					"description": "<p>Lists custom tape pools. You specify custom tape pools to list by specifying one or more custom tape pool Amazon Resource Names (ARNs). If you don't specify a custom tape pool ARN, the operation lists all custom tape pools.</p> <p>This operation supports pagination. You can optionally specify the <code>Limit</code> parameter in the body to limit the number of tape pools in the response. If the number of tape pools returned in the response is truncated, the response includes a <code>Marker</code> element that you can use in your subsequent request to retrieve the next set of tape pools.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.ListTapePools"
						}
					}
				},
				{
					"name": "List Tapes",
					"value": "List Tapes",
					"action": "List Tapes",
					"description": "<p>Lists virtual tapes in your virtual tape library (VTL) and your virtual tape shelf (VTS). You specify the tapes to list by specifying one or more tape Amazon Resource Names (ARNs). If you don't specify a tape ARN, the operation lists all virtual tapes in both your VTL and VTS.</p> <p>This operation supports pagination. By default, the operation returns a maximum of up to 100 tapes. You can optionally specify the <code>Limit</code> parameter in the body to limit the number of tapes in the response. If the number of tapes returned in the response is truncated, the response includes a <code>Marker</code> element that you can use in your subsequent request to retrieve the next set of tapes. This operation is only supported in the tape gateway type.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.ListTapes"
						}
					}
				},
				{
					"name": "List Volume Initiators",
					"value": "List Volume Initiators",
					"action": "List Volume Initiators",
					"description": "Lists iSCSI initiators that are connected to a volume. You can use this operation to determine whether a volume is being used or not. This operation is only supported in the cached volume and stored volume gateway types.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators"
						}
					}
				},
				{
					"name": "List Volume Recovery Points",
					"value": "List Volume Recovery Points",
					"action": "List Volume Recovery Points",
					"description": "<p>Lists the recovery points for a specified gateway. This operation is only supported in the cached volume gateway type.</p> <p>Each cache volume has one recovery point. A volume recovery point is a point in time at which all data of the volume is consistent and from which you can create a snapshot or clone a new cached volume from a source volume. To create a snapshot from a volume recovery point use the <a>CreateSnapshotFromVolumeRecoveryPoint</a> operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints"
						}
					}
				},
				{
					"name": "List Volumes",
					"value": "List Volumes",
					"action": "List Volumes",
					"description": "<p>Lists the iSCSI stored volumes of a gateway. Results are sorted by volume ARN. The response includes only the volume ARNs. If you want additional volume information, use the <a>DescribeStorediSCSIVolumes</a> or the <a>DescribeCachediSCSIVolumes</a> API.</p> <p>The operation supports pagination. By default, the operation returns a maximum of up to 100 volumes. You can optionally specify the <code>Limit</code> field in the body to limit the number of volumes in the response. If the number of volumes returned in the response is truncated, the response includes a Marker field. You can use this Marker value in your subsequent request to retrieve the next set of volumes. This operation is only supported in the cached volume and stored volume gateway types.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.ListVolumes"
						}
					}
				},
				{
					"name": "Notify When Uploaded",
					"value": "Notify When Uploaded",
					"action": "Notify When Uploaded",
					"description": "<p>Sends you notification through CloudWatch Events when all files written to your file share have been uploaded to S3. Amazon S3.</p> <p>Storage Gateway can send a notification through Amazon CloudWatch Events when all files written to your file share up to that point in time have been uploaded to Amazon S3. These files include files written to the file share up to the time that you make a request for notification. When the upload is done, Storage Gateway sends you notification through an Amazon CloudWatch Event. You can configure CloudWatch Events to send the notification through event targets such as Amazon SNS or Lambda function. This operation is only supported for S3 File Gateways.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/storagegateway/latest/userguide/monitoring-file-gateway.html#get-upload-notification\">Getting file upload notification</a> in the <i>Storage Gateway User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.NotifyWhenUploaded"
						}
					}
				},
				{
					"name": "Refresh Cache",
					"value": "Refresh Cache",
					"action": "Refresh Cache",
					"description": "<p>Refreshes the cached inventory of objects for the specified file share. This operation finds objects in the Amazon S3 bucket that were added, removed, or replaced since the gateway last listed the bucket's contents and cached the results. This operation does not import files into the S3 File Gateway cache storage. It only updates the cached inventory to reflect changes in the inventory of the objects in the S3 bucket. This operation is only supported in the S3 File Gateway types.</p> <p>You can subscribe to be notified through an Amazon CloudWatch event when your <code>RefreshCache</code> operation completes. For more information, see <a href=\"https://docs.aws.amazon.com/storagegateway/latest/userguide/monitoring-file-gateway.html#get-notification\">Getting notified about file operations</a> in the <i>Storage Gateway User Guide</i>. This operation is Only supported for S3 File Gateways.</p> <p>When this API is called, it only initiates the refresh operation. When the API call completes and returns a success code, it doesn't necessarily mean that the file refresh has completed. You should use the refresh-complete notification to determine that the operation has completed before you check for new files on the gateway file share. You can subscribe to be notified through a CloudWatch event when your <code>RefreshCache</code> operation completes.</p> <p>Throttle limit: This API is asynchronous, so the gateway will accept no more than two refreshes at any time. We recommend using the refresh-complete CloudWatch event notification before issuing additional requests. For more information, see <a href=\"https://docs.aws.amazon.com/storagegateway/latest/userguide/monitoring-file-gateway.html#get-notification\">Getting notified about file operations</a> in the <i>Storage Gateway User Guide</i>.</p> <important> <ul> <li> <p>Wait at least 60 seconds between consecutive RefreshCache API requests.</p> </li> <li> <p>RefreshCache does not evict cache entries if invoked consecutively within 60 seconds of a previous RefreshCache request.</p> </li> <li> <p>If you invoke the RefreshCache API when two requests are already being processed, any new request will cause an <code>InvalidGatewayRequestException</code> error because too many requests were sent to the server.</p> </li> </ul> </important> <note> <p>The S3 bucket name does not need to be included when entering the list of folders in the FolderList parameter.</p> </note> <p>For more information, see <a href=\"https://docs.aws.amazon.com/storagegateway/latest/userguide/monitoring-file-gateway.html#get-notification\">Getting notified about file operations</a> in the <i>Storage Gateway User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.RefreshCache"
						}
					}
				},
				{
					"name": "Remove Tags From Resource",
					"value": "Remove Tags From Resource",
					"action": "Remove Tags From Resource",
					"description": "Removes one or more tags from the specified resource. This operation is supported in storage gateways of all types.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource"
						}
					}
				},
				{
					"name": "Reset Cache",
					"value": "Reset Cache",
					"action": "Reset Cache",
					"description": "<p>Resets all cache disks that have encountered an error and makes the disks available for reconfiguration as cache storage. If your cache disk encounters an error, the gateway prevents read and write operations on virtual tapes in the gateway. For example, an error can occur when a disk is corrupted or removed from the gateway. When a cache is reset, the gateway loses its cache storage. At this point, you can reconfigure the disks as cache disks. This operation is only supported in the cached volume and tape types.</p> <important> <p>If the cache disk you are resetting contains data that has not been uploaded to Amazon S3 yet, that data can be lost. After you reset cache disks, there will be no configured cache disks left in the gateway, so you must configure at least one new cache disk for your gateway to function properly.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.ResetCache"
						}
					}
				},
				{
					"name": "Retrieve Tape Archive",
					"value": "Retrieve Tape Archive",
					"action": "Retrieve Tape Archive",
					"description": "<p>Retrieves an archived virtual tape from the virtual tape shelf (VTS) to a tape gateway. Virtual tapes archived in the VTS are not associated with any gateway. However after a tape is retrieved, it is associated with a gateway, even though it is also listed in the VTS, that is, archive. This operation is only supported in the tape gateway type.</p> <p>Once a tape is successfully retrieved to a gateway, it cannot be retrieved again to another gateway. You must archive the tape again before you can retrieve it to another gateway. This operation is only supported in the tape gateway type.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive"
						}
					}
				},
				{
					"name": "Retrieve Tape Recovery Point",
					"value": "Retrieve Tape Recovery Point",
					"action": "Retrieve Tape Recovery Point",
					"description": "<p>Retrieves the recovery point for the specified virtual tape. This operation is only supported in the tape gateway type.</p> <p>A recovery point is a point in time view of a virtual tape at which all the data on the tape is consistent. If your gateway crashes, virtual tapes that have recovery points can be recovered to a new gateway.</p> <note> <p>The virtual tape can be retrieved to only one gateway. The retrieved tape is read-only. The virtual tape can be retrieved to only a tape gateway. There is no charge for retrieving recovery points.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint"
						}
					}
				},
				{
					"name": "Set Local Console Password",
					"value": "Set Local Console Password",
					"action": "Set Local Console Password",
					"description": "Sets the password for your VM local console. When you log in to the local console for the first time, you log in to the VM with the default credentials. We recommend that you set a new password. You don't need to know the default password to set a new password.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword"
						}
					}
				},
				{
					"name": "Set SMB Guest Password",
					"value": "Set SMB Guest Password",
					"action": "Set SMB Guest Password",
					"description": "Sets the password for the guest user <code>smbguest</code>. The <code>smbguest</code> user is the user when the authentication method for the file share is set to <code>GuestAccess</code>. This operation only supported for S3 File Gateways",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword"
						}
					}
				},
				{
					"name": "Shutdown Gateway",
					"value": "Shutdown Gateway",
					"action": "Shutdown Gateway",
					"description": "<p>Shuts down a gateway. To specify which gateway to shut down, use the Amazon Resource Name (ARN) of the gateway in the body of your request.</p> <p>The operation shuts down the gateway service component running in the gateway's virtual machine (VM) and not the host VM.</p> <note> <p>If you want to shut down the VM, it is recommended that you first shut down the gateway component in the VM to avoid unpredictable conditions.</p> </note> <p>After the gateway is shutdown, you cannot call any other API except <a>StartGateway</a>, <a>DescribeGatewayInformation</a>, and <a>ListGateways</a>. For more information, see <a>ActivateGateway</a>. Your applications cannot read from or write to the gateway's storage volumes, and there are no snapshots taken.</p> <note> <p>When you make a shutdown request, you will get a <code>200 OK</code> success response immediately. However, it might take some time for the gateway to shut down. You can call the <a>DescribeGatewayInformation</a> API to check the status. For more information, see <a>ActivateGateway</a>.</p> </note> <p>If do not intend to use the gateway again, you must delete the gateway (using <a>DeleteGateway</a>) to no longer pay software charges associated with the gateway.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.ShutdownGateway"
						}
					}
				},
				{
					"name": "Start Availability Monitor Test",
					"value": "Start Availability Monitor Test",
					"action": "Start Availability Monitor Test",
					"description": "<p>Start a test that verifies that the specified gateway is configured for High Availability monitoring in your host environment. This request only initiates the test and that a successful response only indicates that the test was started. It doesn't indicate that the test passed. For the status of the test, invoke the <code>DescribeAvailabilityMonitorTest</code> API.</p> <note> <p>Starting this test will cause your gateway to go offline for a brief period.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest"
						}
					}
				},
				{
					"name": "Start Gateway",
					"value": "Start Gateway",
					"action": "Start Gateway",
					"description": "<p>Starts a gateway that you previously shut down (see <a>ShutdownGateway</a>). After the gateway starts, you can then make other API calls, your applications can read from or write to the gateway's storage volumes and you will be able to take snapshot backups.</p> <note> <p>When you make a request, you will get a 200 OK success response immediately. However, it might take some time for the gateway to be ready. You should call <a>DescribeGatewayInformation</a> and check the status before making any additional API calls. For more information, see <a>ActivateGateway</a>.</p> </note> <p>To specify which gateway to start, use the Amazon Resource Name (ARN) of the gateway in your request.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.StartGateway"
						}
					}
				},
				{
					"name": "Update Automatic Tape Creation Policy",
					"value": "Update Automatic Tape Creation Policy",
					"action": "Update Automatic Tape Creation Policy",
					"description": "<p>Updates the automatic tape creation policy of a gateway. Use this to update the policy with a new set of automatic tape creation rules. This is only supported for tape gateways.</p> <p>By default, there is no automatic tape creation policy.</p> <note> <p>A gateway can have only one automatic tape creation policy.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy"
						}
					}
				},
				{
					"name": "Update Bandwidth Rate Limit",
					"value": "Update Bandwidth Rate Limit",
					"action": "Update Bandwidth Rate Limit",
					"description": "<p>Updates the bandwidth rate limits of a gateway. You can update both the upload and download bandwidth rate limit or specify only one of the two. If you don't set a bandwidth rate limit, the existing rate limit remains. This operation is supported only for the stored volume, cached volume, and tape gateway types. To update bandwidth rate limits for S3 file gateways, use <a>UpdateBandwidthRateLimitSchedule</a>.</p> <p>By default, a gateway's bandwidth rate limits are not set. If you don't set any limit, the gateway does not have any limitations on its bandwidth usage and could potentially use the maximum available bandwidth.</p> <p>To specify which gateway to update, use the Amazon Resource Name (ARN) of the gateway in your request.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimit"
						}
					}
				},
				{
					"name": "Update Bandwidth Rate Limit Schedule",
					"value": "Update Bandwidth Rate Limit Schedule",
					"action": "Update Bandwidth Rate Limit Schedule",
					"description": " Updates the bandwidth rate limit schedule for a specified gateway. By default, gateways do not have bandwidth rate limit schedules, which means no bandwidth rate limiting is in effect. Use this to initiate or update a gateway's bandwidth rate limit schedule. This operation is supported only for volume, tape and S3 file gateways. FSx file gateways do not support bandwidth rate limits.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule"
						}
					}
				},
				{
					"name": "Update Chap Credentials",
					"value": "Update Chap Credentials",
					"action": "Update Chap Credentials",
					"description": "<p>Updates the Challenge-Handshake Authentication Protocol (CHAP) credentials for a specified iSCSI target. By default, a gateway does not have CHAP enabled; however, for added security, you might use it. This operation is supported in the volume and tape gateway types.</p> <important> <p>When you update CHAP credentials, all existing connections on the target are closed and initiators must reconnect with the new credentials.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.UpdateChapCredentials"
						}
					}
				},
				{
					"name": "Update File System Association",
					"value": "Update File System Association",
					"action": "Update File System Association",
					"description": "Updates a file system association. This operation is only supported in the FSx File Gateways.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation"
						}
					}
				},
				{
					"name": "Update Gateway Information",
					"value": "Update Gateway Information",
					"action": "Update Gateway Information",
					"description": "<p>Updates a gateway's metadata, which includes the gateway's name and time zone. To specify which gateway to update, use the Amazon Resource Name (ARN) of the gateway in your request.</p> <note> <p>For gateways activated after September 2, 2015, the gateway's ARN contains the gateway ID rather than the gateway name. However, changing the name of the gateway has no effect on the gateway's ARN.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation"
						}
					}
				},
				{
					"name": "Update Gateway Software Now",
					"value": "Update Gateway Software Now",
					"action": "Update Gateway Software Now",
					"description": "<p>Updates the gateway virtual machine (VM) software. The request immediately triggers the software update.</p> <note> <p>When you make this request, you get a <code>200 OK</code> success response immediately. However, it might take some time for the update to complete. You can call <a>DescribeGatewayInformation</a> to verify the gateway is in the <code>STATE_RUNNING</code> state.</p> </note> <important> <p>A software update forces a system restart of your gateway. You can minimize the chance of any disruption to your applications by increasing your iSCSI Initiators' timeouts. For more information about increasing iSCSI Initiator timeouts for Windows and Linux, see <a href=\"https://docs.aws.amazon.com/storagegateway/latest/userguide/ConfiguringiSCSIClientInitiatorWindowsClient.html#CustomizeWindowsiSCSISettings\">Customizing your Windows iSCSI settings</a> and <a href=\"https://docs.aws.amazon.com/storagegateway/latest/userguide/ConfiguringiSCSIClientInitiatorRedHatClient.html#CustomizeLinuxiSCSISettings\">Customizing your Linux iSCSI settings</a>, respectively.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.UpdateGatewaySoftwareNow"
						}
					}
				},
				{
					"name": "Update Maintenance Start Time",
					"value": "Update Maintenance Start Time",
					"action": "Update Maintenance Start Time",
					"description": "Updates a gateway's weekly maintenance start time information, including day and time of the week. The maintenance time is the time in your gateway's time zone.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime"
						}
					}
				},
				{
					"name": "Update NFS File Share",
					"value": "Update NFS File Share",
					"action": "Update NFS File Share",
					"description": "<p>Updates a Network File System (NFS) file share. This operation is only supported in S3 File Gateways.</p> <note> <p>To leave a file share field unchanged, set the corresponding input field to null.</p> </note> <p>Updates the following file share settings:</p> <ul> <li> <p>Default storage class for your S3 bucket</p> </li> <li> <p>Metadata defaults for your S3 bucket</p> </li> <li> <p>Allowed NFS clients for your file share</p> </li> <li> <p>Squash settings</p> </li> <li> <p>Write status of your file share</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare"
						}
					}
				},
				{
					"name": "Update SMB File Share",
					"value": "Update SMB File Share",
					"action": "Update SMB File Share",
					"description": "<p>Updates a Server Message Block (SMB) file share. This operation is only supported for S3 File Gateways.</p> <note> <p>To leave a file share field unchanged, set the corresponding input field to null.</p> </note> <important> <p>File gateways require Security Token Service (Amazon Web Services STS) to be activated to enable you to create a file share. Make sure that Amazon Web Services STS is activated in the Amazon Web Services Region you are creating your file gateway in. If Amazon Web Services STS is not activated in this Amazon Web Services Region, activate it. For information about how to activate Amazon Web Services STS, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html\">Activating and deactivating Amazon Web Services STS in an Amazon Web Services Region</a> in the <i>Identity and Access Management User Guide</i>.</p> <p>File gateways don't support creating hard or symbolic links on a file share.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare"
						}
					}
				},
				{
					"name": "Update SMB File Share Visibility",
					"value": "Update SMB File Share Visibility",
					"action": "Update SMB File Share Visibility",
					"description": "Controls whether the shares on an S3 File Gateway are visible in a net view or browse list. The operation is only supported for S3 File Gateways.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility"
						}
					}
				},
				{
					"name": "Update SMB Local Groups",
					"value": "Update SMB Local Groups",
					"action": "Update SMB Local Groups",
					"description": "Updates the list of Active Directory users and groups that have special permissions for SMB file shares on the gateway.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups"
						}
					}
				},
				{
					"name": "Update SMB Security Strategy",
					"value": "Update SMB Security Strategy",
					"action": "Update SMB Security Strategy",
					"description": "<p>Updates the SMB security strategy on a file gateway. This action is only supported in file gateways.</p> <note> <p>This API is called Security level in the User Guide.</p> <p>A higher security level can affect performance of the gateway.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy"
						}
					}
				},
				{
					"name": "Update Snapshot Schedule",
					"value": "Update Snapshot Schedule",
					"action": "Update Snapshot Schedule",
					"description": "<p>Updates a snapshot schedule configured for a gateway volume. This operation is only supported in the cached volume and stored volume gateway types.</p> <p>The default snapshot schedule for volume is once every 24 hours, starting at the creation time of the volume. You can use this API to change the snapshot schedule configured for the volume.</p> <p>In the request you must identify the gateway volume whose snapshot schedule you want to update, and the schedule information, including when you want the snapshot to begin on a day and the frequency (in hours) of snapshots.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule"
						}
					}
				},
				{
					"name": "Update VTL Device Type",
					"value": "Update VTL Device Type",
					"action": "Update VTL Device Type",
					"description": "Updates the type of medium changer in a tape gateway. When you activate a tape gateway, you select a medium changer type for the tape gateway. This operation enables you to select a different type of medium changer after a tape gateway is activated. This operation is only supported in the tape gateway type.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.ActivateGateway",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Activate Gateway"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.ActivateGateway",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Activate Gateway",
					"value": "StorageGateway_20130630.ActivateGateway"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Activate Gateway"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Activation Key",
			"name": "ActivationKey",
			"type": "string",
			"default": "",
			"description": "<p>Your gateway activation key. You can obtain the activation key by sending an HTTP GET request with redirects enabled to the gateway IP address (port 80). The redirect URL returned in the response provides you the activation key for your gateway in the query string parameter <code>activationKey</code>. It may also include other activation-related parameters, however, these are merely defaults -- the arguments you pass to the <code>ActivateGateway</code> API call determine the actual configuration of your gateway.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/storagegateway/latest/userguide/get-activation-key.html\">Getting activation key</a> in the <i>Storage Gateway User Guide</i>.</p>",
			"routing": {
				"send": {
					"property": "ActivationKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Activate Gateway"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway Name",
			"name": "GatewayName",
			"type": "string",
			"default": "",
			"description": "The name you configured for your gateway.",
			"routing": {
				"send": {
					"property": "GatewayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Activate Gateway"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway Timezone",
			"name": "GatewayTimezone",
			"type": "string",
			"default": "",
			"description": "A value that indicates the time zone you want to set for the gateway. The time zone is of the format \"GMT-hr:mm\" or \"GMT+hr:mm\". For example, GMT-4:00 indicates the time is 4 hours behind GMT. GMT+2:00 indicates the time is 2 hours ahead of GMT. The time zone is used, for example, for scheduling snapshots and your gateway's maintenance schedule.",
			"routing": {
				"send": {
					"property": "GatewayTimezone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Activate Gateway"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway Region",
			"name": "GatewayRegion",
			"type": "string",
			"default": "",
			"description": "<p>A value that indicates the Amazon Web Services Region where you want to store your data. The gateway Amazon Web Services Region specified must be the same Amazon Web Services Region as the Amazon Web Services Region in your <code>Host</code> header in the request. For more information about available Amazon Web Services Regions and endpoints for Storage Gateway, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/sg.html\"> Storage Gateway endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>Valid Values: See <a href=\"https://docs.aws.amazon.com/general/latest/gr/sg.html\"> Storage Gateway endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>. </p>",
			"routing": {
				"send": {
					"property": "GatewayRegion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Activate Gateway"
					]
				}
			}
		},
		{
			"displayName": "Gateway Type",
			"name": "GatewayType",
			"type": "string",
			"default": "",
			"description": "<p>A value that defines the type of gateway to activate. The type specified is critical to all later functions of the gateway and cannot be changed after activation. The default value is <code>CACHED</code>.</p> <p>Valid Values: <code>STORED</code> | <code>CACHED</code> | <code>VTL</code> | <code>VTL_SNOW</code> | <code>FILE_S3</code> | <code>FILE_FSX_SMB</code> </p>",
			"routing": {
				"send": {
					"property": "GatewayType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Activate Gateway"
					]
				}
			}
		},
		{
			"displayName": "Tape Drive Type",
			"name": "TapeDriveType",
			"type": "string",
			"default": "",
			"description": "<p>The value that indicates the type of tape drive to use for tape gateway. This field is optional.</p> <p>Valid Values: <code>IBM-ULT3580-TD5</code> </p>",
			"routing": {
				"send": {
					"property": "TapeDriveType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Activate Gateway"
					]
				}
			}
		},
		{
			"displayName": "Medium Changer Type",
			"name": "MediumChangerType",
			"type": "string",
			"default": "",
			"description": "<p>The value that indicates the type of medium changer to use for tape gateway. This field is optional.</p> <p>Valid Values: <code>STK-L700</code> | <code>AWS-Gateway-VTL</code> | <code>IBM-03584L32-0402</code> </p>",
			"routing": {
				"send": {
					"property": "MediumChangerType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Activate Gateway"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>A list of up to 50 tags that you can assign to the gateway. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers that can be represented in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256 characters.</p> </note>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Activate Gateway"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Activate Gateway"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.AddCache",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Cache"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.AddCache",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Add Cache",
					"value": "StorageGateway_20130630.AddCache"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Cache"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Cache"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Disk Ids",
			"name": "DiskIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.",
			"routing": {
				"send": {
					"property": "DiskIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Cache"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Cache"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.AddTagsToResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.AddTagsToResource",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Add Tags To Resource",
					"value": "StorageGateway_20130630.AddTagsToResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Tags To Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource you want to add tags to.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Tags To Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>The key-value pair that represents the tag you want to add to the resource. The value can be an empty string.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Upload Buffer"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.AddUploadBuffer",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Add Upload Buffer",
					"value": "StorageGateway_20130630.AddUploadBuffer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Upload Buffer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Upload Buffer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Disk Ids",
			"name": "DiskIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.",
			"routing": {
				"send": {
					"property": "DiskIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Upload Buffer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Upload Buffer"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Working Storage"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.AddWorkingStorage",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Add Working Storage",
					"value": "StorageGateway_20130630.AddWorkingStorage"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Working Storage"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Working Storage"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Disk Ids",
			"name": "DiskIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.",
			"routing": {
				"send": {
					"property": "DiskIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Working Storage"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Working Storage"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.AssignTapePool",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Assign Tape Pool"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.AssignTapePool",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Assign Tape Pool",
					"value": "StorageGateway_20130630.AssignTapePool"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Assign Tape Pool"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tape ARN",
			"name": "TapeARN",
			"type": "string",
			"default": "",
			"description": "The unique Amazon Resource Name (ARN) of the virtual tape that you want to add to the tape pool.",
			"routing": {
				"send": {
					"property": "TapeARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Assign Tape Pool"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pool ID",
			"name": "PoolId",
			"type": "string",
			"default": "",
			"description": "The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.",
			"routing": {
				"send": {
					"property": "PoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Assign Tape Pool"
					]
				}
			}
		},
		{
			"displayName": "Bypass Governance Retention",
			"name": "BypassGovernanceRetention",
			"type": "boolean",
			"default": true,
			"description": "<p>Set permissions to bypass governance retention. If the lock type of the archived tape is <code>Governance</code>, the tape's archived age is not older than <code>RetentionLockInDays</code>, and the user does not already have <code>BypassGovernanceRetention</code>, setting this to TRUE enables the user to bypass the retention lock. This parameter is set to true by default for calls from the console.</p> <p>Valid values: <code>TRUE</code> | <code>FALSE</code> </p>",
			"routing": {
				"send": {
					"property": "BypassGovernanceRetention",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Assign Tape Pool"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Assign Tape Pool"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate File System"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.AssociateFileSystem",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Associate File System",
					"value": "StorageGateway_20130630.AssociateFileSystem"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate File System"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Name",
			"name": "UserName",
			"type": "string",
			"default": "",
			"description": "The user name of the user credential that has permission to access the root share D$ of the Amazon FSx file system. The user account must belong to the Amazon FSx delegated admin user group.",
			"routing": {
				"send": {
					"property": "UserName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate File System"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Password",
			"name": "Password",
			"type": "string",
			"default": "",
			"description": "The password of the user credential.",
			"routing": {
				"send": {
					"property": "Password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate File System"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique string value that you supply that is used by the FSx File Gateway to ensure idempotent file system association creation.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate File System"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate File System"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Location ARN",
			"name": "LocationARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the Amazon FSx file system to associate with the FSx File Gateway.",
			"routing": {
				"send": {
					"property": "LocationARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate File System"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A list of up to 50 tags that can be assigned to the file system association. Each tag is a key-value pair.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate File System"
					]
				}
			}
		},
		{
			"displayName": "Audit Destination ARN",
			"name": "AuditDestinationARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the storage used for the audit logs.",
			"routing": {
				"send": {
					"property": "AuditDestinationARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate File System"
					]
				}
			}
		},
		{
			"displayName": "Cache Attributes",
			"name": "CacheAttributes",
			"type": "json",
			"default": "{}",
			"description": "The refresh cache information for the file share or FSx file systems.",
			"routing": {
				"send": {
					"property": "CacheAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate File System"
					]
				}
			}
		},
		{
			"displayName": "Endpoint Network Configuration",
			"name": "EndpointNetworkConfiguration",
			"type": "json",
			"default": "{\n  \"IpAddresses\": [\n    null\n  ]\n}",
			"description": "<p>Specifies the network configuration information for the gateway associated with the Amazon FSx file system.</p> <note> <p>If multiple file systems are associated with this gateway, this parameter's <code>IpAddresses</code> field is required.</p> </note>",
			"routing": {
				"send": {
					"property": "EndpointNetworkConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate File System"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate File System"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.AttachVolume",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Volume"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.AttachVolume",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Attach Volume",
					"value": "StorageGateway_20130630.AttachVolume"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway that you want to attach the volume to.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Volume"
					]
				}
			}
		},
		{
			"displayName": "Target Name",
			"name": "TargetName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
			"routing": {
				"send": {
					"property": "TargetName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Volume ARN",
			"name": "VolumeARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the volume to attach to the specified gateway.",
			"routing": {
				"send": {
					"property": "VolumeARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Network Interface ID",
			"name": "NetworkInterfaceId",
			"type": "string",
			"default": "",
			"description": "<p>The network interface of the gateway on which to expose the iSCSI target. Only IPv4 addresses are accepted. Use <a>DescribeGatewayInformation</a> to get a list of the network interfaces available on a gateway.</p> <p>Valid Values: A valid IP address.</p>",
			"routing": {
				"send": {
					"property": "NetworkInterfaceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Volume"
					]
				}
			}
		},
		{
			"displayName": "Disk ID",
			"name": "DiskId",
			"type": "string",
			"default": "",
			"description": "The unique device ID or other distinguishing data that identifies the local disk used to create the volume. This value is only required when you are attaching a stored volume.",
			"routing": {
				"send": {
					"property": "DiskId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Volume"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Volume"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.CancelArchival",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Archival"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.CancelArchival",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Cancel Archival",
					"value": "StorageGateway_20130630.CancelArchival"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Archival"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Archival"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tape ARN",
			"name": "TapeARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the virtual tape you want to cancel archiving for.",
			"routing": {
				"send": {
					"property": "TapeARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Archival"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Archival"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.CancelRetrieval",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Retrieval"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.CancelRetrieval",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Cancel Retrieval",
					"value": "StorageGateway_20130630.CancelRetrieval"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Retrieval"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Retrieval"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tape ARN",
			"name": "TapeARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the virtual tape you want to cancel retrieval for.",
			"routing": {
				"send": {
					"property": "TapeARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Retrieval"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Retrieval"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.CreateCachediSCSIVolume",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cachedi SCSI Volume"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.CreateCachediSCSIVolume",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Create Cachedi SCSI Volume",
					"value": "StorageGateway_20130630.CreateCachediSCSIVolume"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cachedi SCSI Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cachedi SCSI Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Volume Size In Bytes",
			"name": "VolumeSizeInBytes",
			"type": "number",
			"default": 0,
			"description": "The size of the volume in bytes.",
			"routing": {
				"send": {
					"property": "VolumeSizeInBytes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cachedi SCSI Volume"
					]
				}
			}
		},
		{
			"displayName": "Snapshot ID",
			"name": "SnapshotId",
			"type": "string",
			"default": "",
			"description": "The snapshot ID (e.g. \"snap-1122aabb\") of the snapshot to restore as the new cached volume. Specify this field if you want to create the iSCSI storage volume from a snapshot; otherwise, do not include this field. To list snapshots for your account use <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/APIReference/ApiReference-query-DescribeSnapshots.html\">DescribeSnapshots</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.",
			"routing": {
				"send": {
					"property": "SnapshotId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cachedi SCSI Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target Name",
			"name": "TargetName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
			"routing": {
				"send": {
					"property": "TargetName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cachedi SCSI Volume"
					]
				}
			}
		},
		{
			"displayName": "Source Volume ARN",
			"name": "SourceVolumeARN",
			"type": "string",
			"default": "",
			"description": "The ARN for an existing volume. Specifying this ARN makes the new volume into an exact copy of the specified existing volume's latest recovery point. The <code>VolumeSizeInBytes</code> value for this new volume must be equal to or larger than the size of the existing volume, in bytes.",
			"routing": {
				"send": {
					"property": "SourceVolumeARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cachedi SCSI Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Network Interface ID",
			"name": "NetworkInterfaceId",
			"type": "string",
			"default": "",
			"description": "<p>The network interface of the gateway on which to expose the iSCSI target. Only IPv4 addresses are accepted. Use <a>DescribeGatewayInformation</a> to get a list of the network interfaces available on a gateway.</p> <p>Valid Values: A valid IP address.</p>",
			"routing": {
				"send": {
					"property": "NetworkInterfaceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cachedi SCSI Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique identifier that you use to retry a request. If you retry a request, use the same <code>ClientToken</code> you specified in the initial request.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cachedi SCSI Volume"
					]
				}
			}
		},
		{
			"displayName": "KMS Encrypted",
			"name": "KMSEncrypted",
			"type": "boolean",
			"default": true,
			"description": "<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "KMSEncrypted",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cachedi SCSI Volume"
					]
				}
			}
		},
		{
			"displayName": "KMS Key",
			"name": "KMSKey",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.",
			"routing": {
				"send": {
					"property": "KMSKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cachedi SCSI Volume"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>A list of up to 50 tags that you can assign to a cached volume. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers that you can represent in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256 characters.</p> </note>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cachedi SCSI Volume"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cachedi SCSI Volume"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.CreateNFSFileShare",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.CreateNFSFileShare",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Create NFS File Share",
					"value": "StorageGateway_20130630.CreateNFSFileShare"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique string value that you supply that is used by S3 File Gateway to ensure idempotent file share creation.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "NFS File Share Defaults",
			"name": "NFSFileShareDefaults",
			"type": "json",
			"default": "{\n  \"DirectoryMode\": {},\n  \"GroupId\": {},\n  \"OwnerId\": {}\n}",
			"description": "File share default values. Optional.",
			"routing": {
				"send": {
					"property": "NFSFileShareDefaults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the S3 File Gateway on which you want to create a file share.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "KMS Encrypted",
			"name": "KMSEncrypted",
			"type": "boolean",
			"default": true,
			"description": "<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "KMSEncrypted",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "KMS Key",
			"name": "KMSKey",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.",
			"routing": {
				"send": {
					"property": "KMSKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role",
			"name": "Role",
			"type": "string",
			"default": "",
			"description": "The ARN of the Identity and Access Management (IAM) role that an S3 File Gateway assumes when it accesses the underlying storage.",
			"routing": {
				"send": {
					"property": "Role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Location ARN",
			"name": "LocationARN",
			"type": "string",
			"default": "",
			"description": "<p>A custom ARN for the backend storage used for storing data for file shares. It includes a resource ARN with an optional prefix concatenation. The prefix must end with a forward slash (/).</p> <note> <p>You can specify LocationARN as a bucket ARN, access point ARN or access point alias, as shown in the following examples.</p> <p>Bucket ARN:</p> <p> <code>arn:aws:s3:::my-bucket/prefix/</code> </p> <p>Access point ARN:</p> <p> <code>arn:aws:s3:region:account-id:accesspoint/access-point-name/prefix/</code> </p> <p>If you specify an access point, the bucket policy must be configured to delegate access control to the access point. For information, see <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-policies.html#access-points-delegating-control\">Delegating access control to access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>Access point alias:</p> <p> <code>test-ap-ab123cdef4gehijklmn5opqrstuvuse1a-s3alias</code> </p> </note>",
			"routing": {
				"send": {
					"property": "LocationARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Default Storage Class",
			"name": "DefaultStorageClass",
			"type": "string",
			"default": "",
			"description": "<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>",
			"routing": {
				"send": {
					"property": "DefaultStorageClass",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Object ACL",
			"name": "ObjectACL",
			"type": "options",
			"default": "private",
			"description": "A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.",
			"options": [
				{
					"name": "Private",
					"value": "private"
				},
				{
					"name": "Public Read",
					"value": "public-read"
				},
				{
					"name": "Public Read Write",
					"value": "public-read-write"
				},
				{
					"name": "Authenticated Read",
					"value": "authenticated-read"
				},
				{
					"name": "Bucket Owner Read",
					"value": "bucket-owner-read"
				},
				{
					"name": "Bucket Owner Full Control",
					"value": "bucket-owner-full-control"
				},
				{
					"name": "AWS Exec Read",
					"value": "aws-exec-read"
				}
			],
			"routing": {
				"send": {
					"property": "ObjectACL",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Client List",
			"name": "ClientList",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of clients that are allowed to access the S3 File Gateway. The list must contain either valid IP addresses or valid CIDR blocks.",
			"routing": {
				"send": {
					"property": "ClientList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Squash",
			"name": "Squash",
			"type": "string",
			"default": "",
			"description": "<p>A value that maps a user to anonymous user.</p> <p>Valid values are the following:</p> <ul> <li> <p> <code>RootSquash</code>: Only root is mapped to anonymous user.</p> </li> <li> <p> <code>NoSquash</code>: No one is mapped to anonymous user.</p> </li> <li> <p> <code>AllSquash</code>: Everyone is mapped to anonymous user.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "Squash",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Read Only",
			"name": "ReadOnly",
			"type": "boolean",
			"default": true,
			"description": "<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "ReadOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Guess MIME Type Enabled",
			"name": "GuessMIMETypeEnabled",
			"type": "boolean",
			"default": true,
			"description": "<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "GuessMIMETypeEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Requester Pays",
			"name": "RequesterPays",
			"type": "boolean",
			"default": true,
			"description": "<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "RequesterPays",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>A list of up to 50 tags that can be assigned to the NFS file share. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "File Share Name",
			"name": "FileShareName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>",
			"routing": {
				"send": {
					"property": "FileShareName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Cache Attributes",
			"name": "CacheAttributes",
			"type": "json",
			"default": "{}",
			"description": "Specifies refresh cache information for the file share.",
			"routing": {
				"send": {
					"property": "CacheAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Notification Policy",
			"name": "NotificationPolicy",
			"type": "string",
			"default": "",
			"description": "<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it's best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\\"Upload\\\": {\\\"SettlingTimeInSeconds\\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>",
			"routing": {
				"send": {
					"property": "NotificationPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "VPC Endpoint DNS Name",
			"name": "VPCEndpointDNSName",
			"type": "string",
			"default": "",
			"description": "<p>Specifies the DNS name for the VPC endpoint that the NFS file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>",
			"routing": {
				"send": {
					"property": "VPCEndpointDNSName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Bucket Region",
			"name": "BucketRegion",
			"type": "string",
			"default": "",
			"description": "<p>Specifies the Region of the S3 bucket where the NFS file share stores files.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>",
			"routing": {
				"send": {
					"property": "BucketRegion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Audit Destination ARN",
			"name": "AuditDestinationARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the storage used for audit logs.",
			"routing": {
				"send": {
					"property": "AuditDestinationARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.CreateSMBFileShare",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.CreateSMBFileShare",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Create SMB File Share",
					"value": "StorageGateway_20130630.CreateSMBFileShare"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique string value that you supply that is used by S3 File Gateway to ensure idempotent file share creation.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The ARN of the S3 File Gateway on which you want to create a file share.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "KMS Encrypted",
			"name": "KMSEncrypted",
			"type": "boolean",
			"default": true,
			"description": "<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "KMSEncrypted",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "KMS Key",
			"name": "KMSKey",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.",
			"routing": {
				"send": {
					"property": "KMSKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role",
			"name": "Role",
			"type": "string",
			"default": "",
			"description": "The ARN of the Identity and Access Management (IAM) role that an S3 File Gateway assumes when it accesses the underlying storage.",
			"routing": {
				"send": {
					"property": "Role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Location ARN",
			"name": "LocationARN",
			"type": "string",
			"default": "",
			"description": "<p>A custom ARN for the backend storage used for storing data for file shares. It includes a resource ARN with an optional prefix concatenation. The prefix must end with a forward slash (/).</p> <note> <p>You can specify LocationARN as a bucket ARN, access point ARN or access point alias, as shown in the following examples.</p> <p>Bucket ARN:</p> <p> <code>arn:aws:s3:::my-bucket/prefix/</code> </p> <p>Access point ARN:</p> <p> <code>arn:aws:s3:region:account-id:accesspoint/access-point-name/prefix/</code> </p> <p>If you specify an access point, the bucket policy must be configured to delegate access control to the access point. For information, see <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-policies.html#access-points-delegating-control\">Delegating access control to access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>Access point alias:</p> <p> <code>test-ap-ab123cdef4gehijklmn5opqrstuvuse1a-s3alias</code> </p> </note>",
			"routing": {
				"send": {
					"property": "LocationARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Default Storage Class",
			"name": "DefaultStorageClass",
			"type": "string",
			"default": "",
			"description": "<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>",
			"routing": {
				"send": {
					"property": "DefaultStorageClass",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Object ACL",
			"name": "ObjectACL",
			"type": "options",
			"default": "private",
			"description": "A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.",
			"options": [
				{
					"name": "Private",
					"value": "private"
				},
				{
					"name": "Public Read",
					"value": "public-read"
				},
				{
					"name": "Public Read Write",
					"value": "public-read-write"
				},
				{
					"name": "Authenticated Read",
					"value": "authenticated-read"
				},
				{
					"name": "Bucket Owner Read",
					"value": "bucket-owner-read"
				},
				{
					"name": "Bucket Owner Full Control",
					"value": "bucket-owner-full-control"
				},
				{
					"name": "AWS Exec Read",
					"value": "aws-exec-read"
				}
			],
			"routing": {
				"send": {
					"property": "ObjectACL",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Read Only",
			"name": "ReadOnly",
			"type": "boolean",
			"default": true,
			"description": "<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "ReadOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Guess MIME Type Enabled",
			"name": "GuessMIMETypeEnabled",
			"type": "boolean",
			"default": true,
			"description": "<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "GuessMIMETypeEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Requester Pays",
			"name": "RequesterPays",
			"type": "boolean",
			"default": true,
			"description": "<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "RequesterPays",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "SMBACL Enabled",
			"name": "SMBACLEnabled",
			"type": "boolean",
			"default": true,
			"description": "<p>Set this value to <code>true</code> to enable access control list (ACL) on the SMB file share. Set it to <code>false</code> to map file and directory permissions to the POSIX permissions.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/storagegateway/latest/userguide/smb-acl.html\">Using Microsoft Windows ACLs to control access to an SMB file share</a> in the <i>Storage Gateway User Guide</i>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "SMBACLEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Access Based Enumeration",
			"name": "AccessBasedEnumeration",
			"type": "boolean",
			"default": true,
			"description": "The files and folders on this share will only be visible to users with read access.",
			"routing": {
				"send": {
					"property": "AccessBasedEnumeration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Admin User List",
			"name": "AdminUserList",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>A list of users or groups in the Active Directory that will be granted administrator privileges on the file share. These users can do all file operations as the super-user. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>.</p> <important> <p>Use this option very carefully, because any user in this list can do anything they like on the file share, regardless of file permissions.</p> </important>",
			"routing": {
				"send": {
					"property": "AdminUserList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Valid User List",
			"name": "ValidUserList",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of users or groups in the Active Directory that are allowed to access the file <a href=\"\"/> share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.",
			"routing": {
				"send": {
					"property": "ValidUserList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Invalid User List",
			"name": "InvalidUserList",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of users or groups in the Active Directory that are not allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.",
			"routing": {
				"send": {
					"property": "InvalidUserList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Audit Destination ARN",
			"name": "AuditDestinationARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the storage used for audit logs.",
			"routing": {
				"send": {
					"property": "AuditDestinationARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Authentication",
			"name": "Authentication",
			"type": "string",
			"default": "",
			"description": "<p>The authentication method that users use to access the file share. The default is <code>ActiveDirectory</code>.</p> <p>Valid Values: <code>ActiveDirectory</code> | <code>GuestAccess</code> </p>",
			"routing": {
				"send": {
					"property": "Authentication",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Case Sensitivity",
			"name": "CaseSensitivity",
			"type": "options",
			"default": "ClientSpecified",
			"description": "The case of an object name in an Amazon S3 bucket. For <code>ClientSpecified</code>, the client determines the case sensitivity. For <code>CaseSensitive</code>, the gateway determines the case sensitivity. The default value is <code>ClientSpecified</code>.",
			"options": [
				{
					"name": "Client Specified",
					"value": "ClientSpecified"
				},
				{
					"name": "Case Sensitive",
					"value": "CaseSensitive"
				}
			],
			"routing": {
				"send": {
					"property": "CaseSensitivity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>A list of up to 50 tags that can be assigned to the NFS file share. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "File Share Name",
			"name": "FileShareName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>",
			"routing": {
				"send": {
					"property": "FileShareName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Cache Attributes",
			"name": "CacheAttributes",
			"type": "json",
			"default": "{}",
			"description": "Specifies refresh cache information for the file share.",
			"routing": {
				"send": {
					"property": "CacheAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Notification Policy",
			"name": "NotificationPolicy",
			"type": "string",
			"default": "",
			"description": "<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it's best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\\"Upload\\\": {\\\"SettlingTimeInSeconds\\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>",
			"routing": {
				"send": {
					"property": "NotificationPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "VPC Endpoint DNS Name",
			"name": "VPCEndpointDNSName",
			"type": "string",
			"default": "",
			"description": "<p>Specifies the DNS name for the VPC endpoint that the SMB file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>",
			"routing": {
				"send": {
					"property": "VPCEndpointDNSName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Bucket Region",
			"name": "BucketRegion",
			"type": "string",
			"default": "",
			"description": "<p>Specifies the Region of the S3 bucket where the SMB file share stores files.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>",
			"routing": {
				"send": {
					"property": "BucketRegion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Oplocks Enabled",
			"name": "OplocksEnabled",
			"type": "boolean",
			"default": true,
			"description": "<p>Specifies whether opportunistic locking is enabled for the SMB file share.</p> <note> <p>Enabling opportunistic locking on case-sensitive shares is not recommended for workloads that involve access to files with the same name in different case.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "OplocksEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.CreateSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.CreateSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Create Snapshot",
					"value": "StorageGateway_20130630.CreateSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Volume ARN",
			"name": "VolumeARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.",
			"routing": {
				"send": {
					"property": "VolumeARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Snapshot Description",
			"name": "SnapshotDescription",
			"type": "string",
			"default": "",
			"description": "Textual description of the snapshot that appears in the Amazon EC2 console, Elastic Block Store snapshots panel in the <b>Description</b> field, and in the Storage Gateway snapshot <b>Details</b> pane, <b>Description</b> field.",
			"routing": {
				"send": {
					"property": "SnapshotDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>A list of up to 50 tags that can be assigned to a snapshot. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Snapshot From Volume Recovery Point"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Create Snapshot From Volume Recovery Point",
					"value": "StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Snapshot From Volume Recovery Point"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Volume ARN",
			"name": "VolumeARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.",
			"routing": {
				"send": {
					"property": "VolumeARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Snapshot From Volume Recovery Point"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Snapshot Description",
			"name": "SnapshotDescription",
			"type": "string",
			"default": "",
			"description": "Textual description of the snapshot that appears in the Amazon EC2 console, Elastic Block Store snapshots panel in the <b>Description</b> field, and in the Storage Gateway snapshot <b>Details</b> pane, <b>Description</b> field.",
			"routing": {
				"send": {
					"property": "SnapshotDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Snapshot From Volume Recovery Point"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>A list of up to 50 tags that can be assigned to a snapshot. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Snapshot From Volume Recovery Point"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Snapshot From Volume Recovery Point"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Storedi SCSI Volume"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.CreateStorediSCSIVolume",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Create Storedi SCSI Volume",
					"value": "StorageGateway_20130630.CreateStorediSCSIVolume"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Storedi SCSI Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Storedi SCSI Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Disk ID",
			"name": "DiskId",
			"type": "string",
			"default": "",
			"description": "The unique identifier for the gateway local disk that is configured as a stored volume. Use <a href=\"https://docs.aws.amazon.com/storagegateway/latest/userguide/API_ListLocalDisks.html\">ListLocalDisks</a> to list disk IDs for a gateway.",
			"routing": {
				"send": {
					"property": "DiskId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Storedi SCSI Volume"
					]
				}
			}
		},
		{
			"displayName": "Snapshot ID",
			"name": "SnapshotId",
			"type": "string",
			"default": "",
			"description": "The snapshot ID (e.g., \"snap-1122aabb\") of the snapshot to restore as the new stored volume. Specify this field if you want to create the iSCSI storage volume from a snapshot; otherwise, do not include this field. To list snapshots for your account use <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/APIReference/ApiReference-query-DescribeSnapshots.html\">DescribeSnapshots</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.",
			"routing": {
				"send": {
					"property": "SnapshotId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Storedi SCSI Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Preserve Existing Data",
			"name": "PreserveExistingData",
			"type": "boolean",
			"default": true,
			"description": "<p>Set to <code>true</code> if you want to preserve the data on the local disk. Otherwise, set to <code>false</code> to create an empty volume.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "PreserveExistingData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Storedi SCSI Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target Name",
			"name": "TargetName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
			"routing": {
				"send": {
					"property": "TargetName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Storedi SCSI Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Network Interface ID",
			"name": "NetworkInterfaceId",
			"type": "string",
			"default": "",
			"description": "<p>The network interface of the gateway on which to expose the iSCSI target. Only IPv4 addresses are accepted. Use <a>DescribeGatewayInformation</a> to get a list of the network interfaces available on a gateway.</p> <p>Valid Values: A valid IP address.</p>",
			"routing": {
				"send": {
					"property": "NetworkInterfaceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Storedi SCSI Volume"
					]
				}
			}
		},
		{
			"displayName": "KMS Encrypted",
			"name": "KMSEncrypted",
			"type": "boolean",
			"default": true,
			"description": "<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "KMSEncrypted",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Storedi SCSI Volume"
					]
				}
			}
		},
		{
			"displayName": "KMS Key",
			"name": "KMSKey",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.",
			"routing": {
				"send": {
					"property": "KMSKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Storedi SCSI Volume"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>A list of up to 50 tags that can be assigned to a stored volume. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Storedi SCSI Volume"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Storedi SCSI Volume"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.CreateTapePool",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape Pool"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.CreateTapePool",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Create Tape Pool",
					"value": "StorageGateway_20130630.CreateTapePool"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape Pool"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pool Name",
			"name": "PoolName",
			"type": "string",
			"default": "",
			"description": "The name of the new custom tape pool.",
			"routing": {
				"send": {
					"property": "PoolName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape Pool"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Storage Class",
			"name": "StorageClass",
			"type": "options",
			"default": "DEEP_ARCHIVE",
			"description": "The storage class that is associated with the new custom pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.",
			"options": [
				{
					"name": "DEEP ARCHIVE",
					"value": "DEEP_ARCHIVE"
				},
				{
					"name": "GLACIER",
					"value": "GLACIER"
				}
			],
			"routing": {
				"send": {
					"property": "StorageClass",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape Pool"
					]
				}
			}
		},
		{
			"displayName": "Retention Lock Type",
			"name": "RetentionLockType",
			"type": "options",
			"default": "COMPLIANCE",
			"description": "Tape retention lock can be configured in two modes. When configured in governance mode, Amazon Web Services accounts with specific IAM permissions are authorized to remove the tape retention lock from archived virtual tapes. When configured in compliance mode, the tape retention lock cannot be removed by any user, including the root Amazon Web Services account.",
			"options": [
				{
					"name": "COMPLIANCE",
					"value": "COMPLIANCE"
				},
				{
					"name": "GOVERNANCE",
					"value": "GOVERNANCE"
				},
				{
					"name": "NONE",
					"value": "NONE"
				}
			],
			"routing": {
				"send": {
					"property": "RetentionLockType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape Pool"
					]
				}
			}
		},
		{
			"displayName": "Retention Lock Time In Days",
			"name": "RetentionLockTimeInDays",
			"type": "number",
			"default": 0,
			"description": "Tape retention lock time is set in days. Tape retention lock can be enabled for up to 100 years (36,500 days).",
			"routing": {
				"send": {
					"property": "RetentionLockTimeInDays",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape Pool"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>A list of up to 50 tags that can be assigned to tape pool. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape Pool"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape Pool"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.CreateTapeWithBarcode",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape With Barcode"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.CreateTapeWithBarcode",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Create Tape With Barcode",
					"value": "StorageGateway_20130630.CreateTapeWithBarcode"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape With Barcode"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The unique Amazon Resource Name (ARN) that represents the gateway to associate the virtual tape with. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape With Barcode"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tape Size In Bytes",
			"name": "TapeSizeInBytes",
			"type": "number",
			"default": 0,
			"description": "<p>The size, in bytes, of the virtual tape that you want to create.</p> <note> <p>The size must be aligned by gigabyte (1024*1024*1024 bytes).</p> </note>",
			"routing": {
				"send": {
					"property": "TapeSizeInBytes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape With Barcode"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tape Barcode",
			"name": "TapeBarcode",
			"type": "string",
			"default": "",
			"description": "<p>The barcode that you want to assign to the tape.</p> <note> <p>Barcodes cannot be reused. This includes barcodes used for tapes that have been deleted.</p> </note>",
			"routing": {
				"send": {
					"property": "TapeBarcode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape With Barcode"
					]
				}
			}
		},
		{
			"displayName": "KMS Encrypted",
			"name": "KMSEncrypted",
			"type": "boolean",
			"default": true,
			"description": "<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "KMSEncrypted",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape With Barcode"
					]
				}
			}
		},
		{
			"displayName": "KMS Key",
			"name": "KMSKey",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.",
			"routing": {
				"send": {
					"property": "KMSKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape With Barcode"
					]
				}
			}
		},
		{
			"displayName": "Pool ID",
			"name": "PoolId",
			"type": "string",
			"default": "",
			"description": "The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Deep Archive) that corresponds to the pool.",
			"routing": {
				"send": {
					"property": "PoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape With Barcode"
					]
				}
			}
		},
		{
			"displayName": "Worm",
			"name": "Worm",
			"type": "boolean",
			"default": true,
			"description": "Set to <code>TRUE</code> if the tape you are creating is to be configured as a write-once-read-many (WORM) tape.",
			"routing": {
				"send": {
					"property": "Worm",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape With Barcode"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>A list of up to 50 tags that can be assigned to a virtual tape that has a barcode. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape With Barcode"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tape With Barcode"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.CreateTapes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tapes"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.CreateTapes",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Create Tapes",
					"value": "StorageGateway_20130630.CreateTapes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tapes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The unique Amazon Resource Name (ARN) that represents the gateway to associate the virtual tapes with. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tapes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tape Size In Bytes",
			"name": "TapeSizeInBytes",
			"type": "number",
			"default": 0,
			"description": "<p>The size, in bytes, of the virtual tapes that you want to create.</p> <note> <p>The size must be aligned by gigabyte (1024*1024*1024 bytes).</p> </note>",
			"routing": {
				"send": {
					"property": "TapeSizeInBytes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tapes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "<p>A unique identifier that you use to retry a request. If you retry a request, use the same <code>ClientToken</code> you specified in the initial request.</p> <note> <p>Using the same <code>ClientToken</code> prevents creating the tape multiple times.</p> </note>",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tapes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Num Tapes To Create",
			"name": "NumTapesToCreate",
			"type": "number",
			"default": 0,
			"description": "The number of virtual tapes that you want to create.",
			"routing": {
				"send": {
					"property": "NumTapesToCreate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tapes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tape Barcode Prefix",
			"name": "TapeBarcodePrefix",
			"type": "string",
			"default": "",
			"description": "<p>A prefix that you append to the barcode of the virtual tape you are creating. This prefix makes the barcode unique.</p> <note> <p>The prefix must be 1-4 characters in length and must be one of the uppercase letters from A to Z.</p> </note>",
			"routing": {
				"send": {
					"property": "TapeBarcodePrefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tapes"
					]
				}
			}
		},
		{
			"displayName": "KMS Encrypted",
			"name": "KMSEncrypted",
			"type": "boolean",
			"default": true,
			"description": "<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "KMSEncrypted",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tapes"
					]
				}
			}
		},
		{
			"displayName": "KMS Key",
			"name": "KMSKey",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.",
			"routing": {
				"send": {
					"property": "KMSKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tapes"
					]
				}
			}
		},
		{
			"displayName": "Pool ID",
			"name": "PoolId",
			"type": "string",
			"default": "",
			"description": "The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.",
			"routing": {
				"send": {
					"property": "PoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tapes"
					]
				}
			}
		},
		{
			"displayName": "Worm",
			"name": "Worm",
			"type": "boolean",
			"default": true,
			"description": "Set to <code>TRUE</code> if the tape you are creating is to be configured as a write-once-read-many (WORM) tape.",
			"routing": {
				"send": {
					"property": "Worm",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tapes"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>A list of up to 50 tags that can be assigned to a virtual tape. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tapes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tapes"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Automatic Tape Creation Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Delete Automatic Tape Creation Policy",
					"value": "StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Automatic Tape Creation Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Automatic Tape Creation Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Automatic Tape Creation Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bandwidth Rate Limit"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DeleteBandwidthRateLimit",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Delete Bandwidth Rate Limit",
					"value": "StorageGateway_20130630.DeleteBandwidthRateLimit"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bandwidth Rate Limit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bandwidth Rate Limit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bandwidth Type",
			"name": "BandwidthType",
			"type": "string",
			"default": "",
			"description": "<p>One of the BandwidthType values that indicates the gateway bandwidth rate limit to delete.</p> <p>Valid Values: <code>UPLOAD</code> | <code>DOWNLOAD</code> | <code>ALL</code> </p>",
			"routing": {
				"send": {
					"property": "BandwidthType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bandwidth Rate Limit"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bandwidth Rate Limit"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Chap Credentials"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DeleteChapCredentials",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Delete Chap Credentials",
					"value": "StorageGateway_20130630.DeleteChapCredentials"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Chap Credentials"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target ARN",
			"name": "TargetARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.",
			"routing": {
				"send": {
					"property": "TargetARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Chap Credentials"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Initiator Name",
			"name": "InitiatorName",
			"type": "string",
			"default": "",
			"description": "The iSCSI initiator that connects to the target.",
			"routing": {
				"send": {
					"property": "InitiatorName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Chap Credentials"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Chap Credentials"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DeleteFileShare",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete File Share"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DeleteFileShare",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Delete File Share",
					"value": "StorageGateway_20130630.DeleteFileShare"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete File Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "File Share ARN",
			"name": "FileShareARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the file share to be deleted.",
			"routing": {
				"send": {
					"property": "FileShareARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete File Share"
					]
				}
			}
		},
		{
			"displayName": "Force Delete",
			"name": "ForceDelete",
			"type": "boolean",
			"default": true,
			"description": "<p>If this value is set to <code>true</code>, the operation deletes a file share immediately and aborts all data uploads to Amazon Web Services. Otherwise, the file share is not deleted until all data is uploaded to Amazon Web Services. This process aborts the data upload process, and the file share enters the <code>FORCE_DELETING</code> status.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "ForceDelete",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete File Share"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete File Share"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DeleteGateway",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Gateway"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DeleteGateway",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Delete Gateway",
					"value": "StorageGateway_20130630.DeleteGateway"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Gateway"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Gateway"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Gateway"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DeleteSnapshotSchedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Snapshot Schedule"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DeleteSnapshotSchedule",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Delete Snapshot Schedule",
					"value": "StorageGateway_20130630.DeleteSnapshotSchedule"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Snapshot Schedule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Volume ARN",
			"name": "VolumeARN",
			"type": "string",
			"default": "",
			"description": "The volume which snapshot schedule to delete.",
			"routing": {
				"send": {
					"property": "VolumeARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Snapshot Schedule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Snapshot Schedule"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DeleteTape",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tape"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DeleteTape",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Delete Tape",
					"value": "StorageGateway_20130630.DeleteTape"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tape"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The unique Amazon Resource Name (ARN) of the gateway that the virtual tape to delete is associated with. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tape"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tape ARN",
			"name": "TapeARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the virtual tape to delete.",
			"routing": {
				"send": {
					"property": "TapeARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tape"
					]
				}
			}
		},
		{
			"displayName": "Bypass Governance Retention",
			"name": "BypassGovernanceRetention",
			"type": "boolean",
			"default": true,
			"description": "Set to <code>TRUE</code> to delete an archived tape that belongs to a custom pool with tape retention lock. Only archived tapes with tape retention lock set to <code>governance</code> can be deleted. Archived tapes with tape retention lock set to <code>compliance</code> can't be deleted.",
			"routing": {
				"send": {
					"property": "BypassGovernanceRetention",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tape"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tape"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tape Archive"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DeleteTapeArchive",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Delete Tape Archive",
					"value": "StorageGateway_20130630.DeleteTapeArchive"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tape Archive"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tape ARN",
			"name": "TapeARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the virtual tape to delete from the virtual tape shelf (VTS).",
			"routing": {
				"send": {
					"property": "TapeARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tape Archive"
					]
				}
			}
		},
		{
			"displayName": "Bypass Governance Retention",
			"name": "BypassGovernanceRetention",
			"type": "boolean",
			"default": true,
			"description": "Set to <code>TRUE</code> to delete an archived tape that belongs to a custom pool with tape retention lock. Only archived tapes with tape retention lock set to <code>governance</code> can be deleted. Archived tapes with tape retention lock set to <code>compliance</code> can't be deleted.",
			"routing": {
				"send": {
					"property": "BypassGovernanceRetention",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tape Archive"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tape Archive"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DeleteTapePool",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tape Pool"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DeleteTapePool",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Delete Tape Pool",
					"value": "StorageGateway_20130630.DeleteTapePool"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tape Pool"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pool ARN",
			"name": "PoolARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the custom tape pool to delete.",
			"routing": {
				"send": {
					"property": "PoolARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tape Pool"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tape Pool"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DeleteVolume",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Volume"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DeleteVolume",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Delete Volume",
					"value": "StorageGateway_20130630.DeleteVolume"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Volume ARN",
			"name": "VolumeARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.",
			"routing": {
				"send": {
					"property": "VolumeARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Volume"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Volume"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Availability Monitor Test"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeAvailabilityMonitorTest",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe Availability Monitor Test",
					"value": "StorageGateway_20130630.DescribeAvailabilityMonitorTest"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Availability Monitor Test"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Availability Monitor Test"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Availability Monitor Test"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Bandwidth Rate Limit"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeBandwidthRateLimit",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe Bandwidth Rate Limit",
					"value": "StorageGateway_20130630.DescribeBandwidthRateLimit"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Bandwidth Rate Limit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Bandwidth Rate Limit"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Bandwidth Rate Limit"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Bandwidth Rate Limit Schedule"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeBandwidthRateLimitSchedule",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe Bandwidth Rate Limit Schedule",
					"value": "StorageGateway_20130630.DescribeBandwidthRateLimitSchedule"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Bandwidth Rate Limit Schedule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Bandwidth Rate Limit Schedule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Bandwidth Rate Limit Schedule"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeCache",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Cache"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeCache",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe Cache",
					"value": "StorageGateway_20130630.DescribeCache"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Cache"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Cache"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Cache"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Cachedi SCSI Volumes"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeCachediSCSIVolumes",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe Cachedi SCSI Volumes",
					"value": "StorageGateway_20130630.DescribeCachediSCSIVolumes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Cachedi SCSI Volumes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Volume AR Ns",
			"name": "VolumeARNs",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of strings where each string represents the Amazon Resource Name (ARN) of a cached volume. All of the specified cached volumes must be from the same gateway. Use <a>ListVolumes</a> to get volume ARNs for a gateway.",
			"routing": {
				"send": {
					"property": "VolumeARNs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Cachedi SCSI Volumes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Cachedi SCSI Volumes"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Chap Credentials"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeChapCredentials",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe Chap Credentials",
					"value": "StorageGateway_20130630.DescribeChapCredentials"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Chap Credentials"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target ARN",
			"name": "TargetARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.",
			"routing": {
				"send": {
					"property": "TargetARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Chap Credentials"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Chap Credentials"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe File System Associations"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeFileSystemAssociations",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe File System Associations",
					"value": "StorageGateway_20130630.DescribeFileSystemAssociations"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe File System Associations"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "File System Association ARN List",
			"name": "FileSystemAssociationARNList",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array containing the Amazon Resource Name (ARN) of each file system association to be described.",
			"routing": {
				"send": {
					"property": "FileSystemAssociationARNList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe File System Associations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe File System Associations"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Gateway Information"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeGatewayInformation",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe Gateway Information",
					"value": "StorageGateway_20130630.DescribeGatewayInformation"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Gateway Information"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Gateway Information"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Gateway Information"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Maintenance Start Time"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeMaintenanceStartTime",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe Maintenance Start Time",
					"value": "StorageGateway_20130630.DescribeMaintenanceStartTime"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Maintenance Start Time"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Maintenance Start Time"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Maintenance Start Time"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe NFS File Shares"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeNFSFileShares",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe NFS File Shares",
					"value": "StorageGateway_20130630.DescribeNFSFileShares"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe NFS File Shares"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "File Share ARN List",
			"name": "FileShareARNList",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array containing the Amazon Resource Name (ARN) of each file share to be described.",
			"routing": {
				"send": {
					"property": "FileShareARNList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe NFS File Shares"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe NFS File Shares"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe SMB File Shares"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeSMBFileShares",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe SMB File Shares",
					"value": "StorageGateway_20130630.DescribeSMBFileShares"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe SMB File Shares"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "File Share ARN List",
			"name": "FileShareARNList",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array containing the Amazon Resource Name (ARN) of each file share to be described.",
			"routing": {
				"send": {
					"property": "FileShareARNList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe SMB File Shares"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe SMB File Shares"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe SMB Settings"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeSMBSettings",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe SMB Settings",
					"value": "StorageGateway_20130630.DescribeSMBSettings"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe SMB Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe SMB Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe SMB Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Snapshot Schedule"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeSnapshotSchedule",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe Snapshot Schedule",
					"value": "StorageGateway_20130630.DescribeSnapshotSchedule"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Snapshot Schedule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Volume ARN",
			"name": "VolumeARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.",
			"routing": {
				"send": {
					"property": "VolumeARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Snapshot Schedule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Snapshot Schedule"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Storedi SCSI Volumes"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeStorediSCSIVolumes",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe Storedi SCSI Volumes",
					"value": "StorageGateway_20130630.DescribeStorediSCSIVolumes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Storedi SCSI Volumes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Volume AR Ns",
			"name": "VolumeARNs",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of strings where each string represents the Amazon Resource Name (ARN) of a stored volume. All of the specified stored volumes must be from the same gateway. Use <a>ListVolumes</a> to get volume ARNs for a gateway.",
			"routing": {
				"send": {
					"property": "VolumeARNs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Storedi SCSI Volumes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Storedi SCSI Volumes"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tape Archives"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tape Archives"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tape Archives"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeTapeArchives",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe Tape Archives",
					"value": "StorageGateway_20130630.DescribeTapeArchives"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tape Archives"
					]
				}
			}
		},
		{
			"displayName": "Tape AR Ns",
			"name": "TapeARNs",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe.",
			"routing": {
				"send": {
					"property": "TapeARNs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tape Archives"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": "An opaque string that indicates the position at which to begin describing virtual tapes.",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tape Archives"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "Specifies that the number of virtual tapes described be limited to the specified number.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tape Archives"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tape Archives"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tape Recovery Points"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tape Recovery Points"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tape Recovery Points"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeTapeRecoveryPoints",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe Tape Recovery Points",
					"value": "StorageGateway_20130630.DescribeTapeRecoveryPoints"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tape Recovery Points"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tape Recovery Points"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": "An opaque string that indicates the position at which to begin describing the virtual tape recovery points.",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tape Recovery Points"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "Specifies that the number of virtual tape recovery points that are described be limited to the specified number.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tape Recovery Points"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tape Recovery Points"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeTapes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tapes"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tapes"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tapes"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeTapes",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe Tapes",
					"value": "StorageGateway_20130630.DescribeTapes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tapes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tapes"
					]
				}
			}
		},
		{
			"displayName": "Tape AR Ns",
			"name": "TapeARNs",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe. If this parameter is not specified, Tape gateway returns a description of all virtual tapes associated with the specified gateway.",
			"routing": {
				"send": {
					"property": "TapeARNs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tapes"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": "<p>A marker value, obtained in a previous call to <code>DescribeTapes</code>. This marker indicates which page of results to retrieve.</p> <p>If not specified, the first page of results is retrieved.</p>",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tapes"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "<p>Specifies that the number of virtual tapes described be limited to the specified number.</p> <note> <p>Amazon Web Services may impose its own limit, if this field is not set.</p> </note>",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tapes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tapes"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Upload Buffer"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeUploadBuffer",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe Upload Buffer",
					"value": "StorageGateway_20130630.DescribeUploadBuffer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Upload Buffer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Upload Buffer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Upload Buffer"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe VTL Devices"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe VTL Devices"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe VTL Devices"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeVTLDevices",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe VTL Devices",
					"value": "StorageGateway_20130630.DescribeVTLDevices"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe VTL Devices"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe VTL Devices"
					]
				}
			}
		},
		{
			"displayName": "VTL Device AR Ns",
			"name": "VTLDeviceARNs",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>An array of strings, where each string represents the Amazon Resource Name (ARN) of a VTL device.</p> <note> <p>All of the specified VTL devices must be from the same gateway. If no VTL devices are specified, the result will contain all devices on the specified gateway.</p> </note>",
			"routing": {
				"send": {
					"property": "VTLDeviceARNs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe VTL Devices"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": "An opaque string that indicates the position at which to begin describing the VTL devices.",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe VTL Devices"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "Specifies that the number of VTL devices described be limited to the specified number.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe VTL Devices"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe VTL Devices"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Working Storage"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DescribeWorkingStorage",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Describe Working Storage",
					"value": "StorageGateway_20130630.DescribeWorkingStorage"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Working Storage"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Working Storage"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Working Storage"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DetachVolume",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Volume"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DetachVolume",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Detach Volume",
					"value": "StorageGateway_20130630.DetachVolume"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Volume ARN",
			"name": "VolumeARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the volume to detach from the gateway.",
			"routing": {
				"send": {
					"property": "VolumeARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Volume"
					]
				}
			}
		},
		{
			"displayName": "Force Detach",
			"name": "ForceDetach",
			"type": "boolean",
			"default": true,
			"description": "<p>Set to <code>true</code> to forcibly remove the iSCSI connection of the target volume and detach the volume. The default is <code>false</code>. If this value is set to <code>false</code>, you must manually disconnect the iSCSI connection from the target volume.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "ForceDetach",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Volume"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Volume"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DisableGateway",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disable Gateway"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DisableGateway",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Disable Gateway",
					"value": "StorageGateway_20130630.DisableGateway"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disable Gateway"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disable Gateway"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disable Gateway"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate File System"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.DisassociateFileSystem",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Disassociate File System",
					"value": "StorageGateway_20130630.DisassociateFileSystem"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate File System"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "File System Association ARN",
			"name": "FileSystemAssociationARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the file system association to be deleted.",
			"routing": {
				"send": {
					"property": "FileSystemAssociationARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate File System"
					]
				}
			}
		},
		{
			"displayName": "Force Delete",
			"name": "ForceDelete",
			"type": "boolean",
			"default": true,
			"description": "If this value is set to true, the operation disassociates an Amazon FSx file system immediately. It ends all data uploads to the file system, and the file system association enters the <code>FORCE_DELETING</code> status. If this value is set to false, the Amazon FSx file system does not disassociate until all data is uploaded.",
			"routing": {
				"send": {
					"property": "ForceDelete",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate File System"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate File System"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.JoinDomain",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Join Domain"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.JoinDomain",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Join Domain",
					"value": "StorageGateway_20130630.JoinDomain"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Join Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <code>ListGateways</code> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Join Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "DomainName",
			"type": "string",
			"default": "",
			"description": "The name of the domain that you want the gateway to join.",
			"routing": {
				"send": {
					"property": "DomainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Join Domain"
					]
				}
			}
		},
		{
			"displayName": "Organizational Unit",
			"name": "OrganizationalUnit",
			"type": "string",
			"default": "",
			"description": "The organizational unit (OU) is a container in an Active Directory that can hold users, groups, computers, and other OUs and this parameter specifies the OU that the gateway will join within the AD domain.",
			"routing": {
				"send": {
					"property": "OrganizationalUnit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Join Domain"
					]
				}
			}
		},
		{
			"displayName": "Domain Controllers",
			"name": "DomainControllers",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "List of IPv4 addresses, NetBIOS names, or host names of your domain server. If you need to specify the port number include it after the colon (“:”). For example, <code>mydc.mydomain.com:389</code>.",
			"routing": {
				"send": {
					"property": "DomainControllers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Join Domain"
					]
				}
			}
		},
		{
			"displayName": "Timeout In Seconds",
			"name": "TimeoutInSeconds",
			"type": "number",
			"default": 0,
			"description": "Specifies the time in seconds, in which the <code>JoinDomain</code> operation must complete. The default is 20 seconds.",
			"routing": {
				"send": {
					"property": "TimeoutInSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Join Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Name",
			"name": "UserName",
			"type": "string",
			"default": "",
			"description": "Sets the user name of user who has permission to add the gateway to the Active Directory domain. The domain user account should be enabled to join computers to the domain. For example, you can use the domain administrator account or an account with delegated permissions to join computers to the domain.",
			"routing": {
				"send": {
					"property": "UserName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Join Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Password",
			"name": "Password",
			"type": "string",
			"default": "",
			"description": "Sets the password of the user who has permission to add the gateway to the Active Directory domain.",
			"routing": {
				"send": {
					"property": "Password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Join Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Join Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Automatic Tape Creation Policies"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.ListAutomaticTapeCreationPolicies",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 List Automatic Tape Creation Policies",
					"value": "StorageGateway_20130630.ListAutomaticTapeCreationPolicies"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Automatic Tape Creation Policies"
					]
				}
			}
		},
		{
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Automatic Tape Creation Policies"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Automatic Tape Creation Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.ListFileShares",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List File Shares"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List File Shares"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List File Shares"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.ListFileShares",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 List File Shares",
					"value": "StorageGateway_20130630.ListFileShares"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List File Shares"
					]
				}
			}
		},
		{
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway whose file shares you want to list. If this field is not present, all file shares under your account are listed.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List File Shares"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of file shares to return in the response. The value must be an integer with a value greater than zero. Optional.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List File Shares"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": "Opaque pagination token returned from a previous ListFileShares operation. If present, <code>Marker</code> specifies where to continue the list from after a previous call to ListFileShares. Optional.",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List File Shares"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List File Shares"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List File System Associations"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List File System Associations"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List File System Associations"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.ListFileSystemAssociations",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 List File System Associations",
					"value": "StorageGateway_20130630.ListFileSystemAssociations"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List File System Associations"
					]
				}
			}
		},
		{
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List File System Associations"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of file system associations to return in the response. If present, <code>Limit</code> must be an integer with a value greater than zero. Optional.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List File System Associations"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": "Opaque pagination token returned from a previous <code>ListFileSystemAssociations</code> operation. If present, <code>Marker</code> specifies where to continue the list from after a previous call to <code>ListFileSystemAssociations</code>. Optional.",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List File System Associations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List File System Associations"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.ListGateways",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateways"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateways"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateways"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.ListGateways",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 List Gateways",
					"value": "StorageGateway_20130630.ListGateways"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateways"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": "An opaque string that indicates the position at which to begin the returned list of gateways.",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateways"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "Specifies that the list of gateways returned be limited to the specified number of items.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateways"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateways"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.ListLocalDisks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Local Disks"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.ListLocalDisks",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 List Local Disks",
					"value": "StorageGateway_20130630.ListLocalDisks"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Local Disks"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Local Disks"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Local Disks"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 List Tags For Resource",
					"value": "StorageGateway_20130630.ListTagsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource for which you want to list tags.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": "An opaque string that indicates the position at which to begin returning the list of tags.",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "Specifies that the list of tags returned be limited to the specified number of items.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.ListTapePools",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tape Pools"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tape Pools"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tape Pools"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.ListTapePools",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 List Tape Pools",
					"value": "StorageGateway_20130630.ListTapePools"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tape Pools"
					]
				}
			}
		},
		{
			"displayName": "Pool AR Ns",
			"name": "PoolARNs",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The Amazon Resource Name (ARN) of each of the custom tape pools you want to list. If you don't specify a custom tape pool ARN, the response lists all custom tape pools. ",
			"routing": {
				"send": {
					"property": "PoolARNs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tape Pools"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": "A string that indicates the position at which to begin the returned list of tape pools.",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tape Pools"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "An optional number limit for the tape pools in the list returned by this call.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tape Pools"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tape Pools"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.ListTapes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tapes"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tapes"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tapes"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.ListTapes",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 List Tapes",
					"value": "StorageGateway_20130630.ListTapes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tapes"
					]
				}
			}
		},
		{
			"displayName": "Tape AR Ns",
			"name": "TapeARNs",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The Amazon Resource Name (ARN) of each of the tapes you want to list. If you don't specify a tape ARN, the response lists all tapes in both your VTL and VTS.",
			"routing": {
				"send": {
					"property": "TapeARNs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tapes"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": "A string that indicates the position at which to begin the returned list of tapes.",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tapes"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "An optional number limit for the tapes in the list returned by this call.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tapes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tapes"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Volume Initiators"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.ListVolumeInitiators",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 List Volume Initiators",
					"value": "StorageGateway_20130630.ListVolumeInitiators"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Volume Initiators"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Volume ARN",
			"name": "VolumeARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes for the gateway.",
			"routing": {
				"send": {
					"property": "VolumeARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Volume Initiators"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Volume Initiators"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Volume Recovery Points"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.ListVolumeRecoveryPoints",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 List Volume Recovery Points",
					"value": "StorageGateway_20130630.ListVolumeRecoveryPoints"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Volume Recovery Points"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Volume Recovery Points"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Volume Recovery Points"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.ListVolumes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Volumes"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Volumes"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Volumes"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.ListVolumes",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 List Volumes",
					"value": "StorageGateway_20130630.ListVolumes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Volumes"
					]
				}
			}
		},
		{
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Volumes"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": "A string that indicates the position at which to begin the returned list of volumes. Obtain the marker from the response of a previous List iSCSI Volumes request.",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Volumes"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "Specifies that the list of volumes returned be limited to the specified number of items.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Volumes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Volumes"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.NotifyWhenUploaded",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify When Uploaded"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.NotifyWhenUploaded",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Notify When Uploaded",
					"value": "StorageGateway_20130630.NotifyWhenUploaded"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify When Uploaded"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "File Share ARN",
			"name": "FileShareARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the file share.",
			"routing": {
				"send": {
					"property": "FileShareARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify When Uploaded"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify When Uploaded"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.RefreshCache",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Refresh Cache"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.RefreshCache",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Refresh Cache",
					"value": "StorageGateway_20130630.RefreshCache"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Refresh Cache"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "File Share ARN",
			"name": "FileShareARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the file share you want to refresh.",
			"routing": {
				"send": {
					"property": "FileShareARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Refresh Cache"
					]
				}
			}
		},
		{
			"displayName": "Folder List",
			"name": "FolderList",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A comma-separated list of the paths of folders to refresh in the cache. The default is [<code>\"/\"</code>]. The default refreshes objects and folders at the root of the Amazon S3 bucket. If <code>Recursive</code> is set to <code>true</code>, the entire S3 bucket that the file share has access to is refreshed.",
			"routing": {
				"send": {
					"property": "FolderList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Refresh Cache"
					]
				}
			}
		},
		{
			"displayName": "Recursive",
			"name": "Recursive",
			"type": "boolean",
			"default": true,
			"description": "<p>A value that specifies whether to recursively refresh folders in the cache. The refresh includes folders that were in the cache the last time the gateway listed the folder's contents. If this value set to <code>true</code>, each folder that is listed in <code>FolderList</code> is recursively updated. Otherwise, subfolders listed in <code>FolderList</code> are not refreshed. Only objects that are in folders listed directly under <code>FolderList</code> are found and used for the update. The default is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "Recursive",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Refresh Cache"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Refresh Cache"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.RemoveTagsFromResource",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Remove Tags From Resource",
					"value": "StorageGateway_20130630.RemoveTagsFromResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Tags From Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource you want to remove the tags from.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Tags From Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The keys of the tags you want to remove from the specified resource. A tag is composed of a key-value pair.",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.ResetCache",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Cache"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.ResetCache",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Reset Cache",
					"value": "StorageGateway_20130630.ResetCache"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Cache"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Cache"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Cache"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Tape Archive"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.RetrieveTapeArchive",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Retrieve Tape Archive",
					"value": "StorageGateway_20130630.RetrieveTapeArchive"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Tape Archive"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tape ARN",
			"name": "TapeARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the virtual tape you want to retrieve from the virtual tape shelf (VTS).",
			"routing": {
				"send": {
					"property": "TapeARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Tape Archive"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the gateway you want to retrieve the virtual tape to. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.</p> <p>You retrieve archived virtual tapes to only one gateway and the gateway must be a tape gateway.</p>",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Tape Archive"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Tape Archive"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Tape Recovery Point"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.RetrieveTapeRecoveryPoint",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Retrieve Tape Recovery Point",
					"value": "StorageGateway_20130630.RetrieveTapeRecoveryPoint"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Tape Recovery Point"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tape ARN",
			"name": "TapeARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the virtual tape for which you want to retrieve the recovery point.",
			"routing": {
				"send": {
					"property": "TapeARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Tape Recovery Point"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Tape Recovery Point"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Tape Recovery Point"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Local Console Password"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.SetLocalConsolePassword",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Set Local Console Password",
					"value": "StorageGateway_20130630.SetLocalConsolePassword"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Local Console Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Local Console Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Local Console Password",
			"name": "LocalConsolePassword",
			"type": "string",
			"default": "",
			"description": "The password you want to set for your VM local console.",
			"routing": {
				"send": {
					"property": "LocalConsolePassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Local Console Password"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Local Console Password"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set SMB Guest Password"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.SetSMBGuestPassword",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Set SMB Guest Password",
					"value": "StorageGateway_20130630.SetSMBGuestPassword"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set SMB Guest Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the S3 File Gateway the SMB file share is associated with.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set SMB Guest Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Password",
			"name": "Password",
			"type": "string",
			"default": "",
			"description": "The password that you want to set for your SMB server.",
			"routing": {
				"send": {
					"property": "Password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set SMB Guest Password"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set SMB Guest Password"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.ShutdownGateway",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Shutdown Gateway"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.ShutdownGateway",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Shutdown Gateway",
					"value": "StorageGateway_20130630.ShutdownGateway"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Shutdown Gateway"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Shutdown Gateway"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Shutdown Gateway"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Availability Monitor Test"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.StartAvailabilityMonitorTest",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Start Availability Monitor Test",
					"value": "StorageGateway_20130630.StartAvailabilityMonitorTest"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Availability Monitor Test"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Availability Monitor Test"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Availability Monitor Test"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.StartGateway",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Gateway"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.StartGateway",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Start Gateway",
					"value": "StorageGateway_20130630.StartGateway"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Gateway"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Gateway"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Gateway"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Automatic Tape Creation Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Update Automatic Tape Creation Policy",
					"value": "StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Automatic Tape Creation Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Automatic Tape Creation Rules",
			"name": "AutomaticTapeCreationRules",
			"type": "json",
			"default": "[\n  {\n    \"PoolId\": {},\n    \"TapeSizeInBytes\": {},\n    \"MinimumNumTapes\": {},\n    \"Worm\": {}\n  }\n]",
			"description": "An automatic tape creation policy consists of a list of automatic tape creation rules. The rules determine when and how to automatically create new tapes.",
			"routing": {
				"send": {
					"property": "AutomaticTapeCreationRules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Automatic Tape Creation Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Automatic Tape Creation Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Automatic Tape Creation Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bandwidth Rate Limit"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.UpdateBandwidthRateLimit",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Update Bandwidth Rate Limit",
					"value": "StorageGateway_20130630.UpdateBandwidthRateLimit"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bandwidth Rate Limit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bandwidth Rate Limit"
					]
				}
			}
		},
		{
			"displayName": "Average Upload Rate Limit In Bits Per Sec",
			"name": "AverageUploadRateLimitInBitsPerSec",
			"type": "number",
			"default": 0,
			"description": "The average upload bandwidth rate limit in bits per second.",
			"routing": {
				"send": {
					"property": "AverageUploadRateLimitInBitsPerSec",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bandwidth Rate Limit"
					]
				}
			}
		},
		{
			"displayName": "Average Download Rate Limit In Bits Per Sec",
			"name": "AverageDownloadRateLimitInBitsPerSec",
			"type": "number",
			"default": 0,
			"description": "The average download bandwidth rate limit in bits per second.",
			"routing": {
				"send": {
					"property": "AverageDownloadRateLimitInBitsPerSec",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bandwidth Rate Limit"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bandwidth Rate Limit"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bandwidth Rate Limit Schedule"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.UpdateBandwidthRateLimitSchedule",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Update Bandwidth Rate Limit Schedule",
					"value": "StorageGateway_20130630.UpdateBandwidthRateLimitSchedule"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bandwidth Rate Limit Schedule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bandwidth Rate Limit Schedule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bandwidth Rate Limit Intervals",
			"name": "BandwidthRateLimitIntervals",
			"type": "json",
			"default": "[\n  {\n    \"StartMinuteOfHour\": {},\n    \"EndHourOfDay\": {},\n    \"EndMinuteOfHour\": {},\n    \"DaysOfWeek\": {},\n    \"AverageUploadRateLimitInBitsPerSec\": {},\n    \"AverageDownloadRateLimitInBitsPerSec\": {}\n  }\n]",
			"description": " An array containing bandwidth rate limit schedule intervals for a gateway. When no bandwidth rate limit intervals have been scheduled, the array is empty. ",
			"routing": {
				"send": {
					"property": "BandwidthRateLimitIntervals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bandwidth Rate Limit Schedule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bandwidth Rate Limit Schedule"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.UpdateChapCredentials",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Chap Credentials"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.UpdateChapCredentials",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Update Chap Credentials",
					"value": "StorageGateway_20130630.UpdateChapCredentials"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Chap Credentials"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target ARN",
			"name": "TargetARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return the TargetARN for specified VolumeARN.",
			"routing": {
				"send": {
					"property": "TargetARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Chap Credentials"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Secret To Authenticate Initiator",
			"name": "SecretToAuthenticateInitiator",
			"type": "string",
			"default": "",
			"description": "<p>The secret key that the initiator (for example, the Windows client) must provide to participate in mutual CHAP with the target.</p> <note> <p>The secret key must be between 12 and 16 bytes when encoded in UTF-8.</p> </note>",
			"routing": {
				"send": {
					"property": "SecretToAuthenticateInitiator",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Chap Credentials"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Initiator Name",
			"name": "InitiatorName",
			"type": "string",
			"default": "",
			"description": "The iSCSI initiator that connects to the target.",
			"routing": {
				"send": {
					"property": "InitiatorName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Chap Credentials"
					]
				}
			}
		},
		{
			"displayName": "Secret To Authenticate Target",
			"name": "SecretToAuthenticateTarget",
			"type": "string",
			"default": "",
			"description": "<p>The secret key that the target must provide to participate in mutual CHAP with the initiator (e.g. Windows client).</p> <p>Byte constraints: Minimum bytes of 12. Maximum bytes of 16.</p> <note> <p>The secret key must be between 12 and 16 bytes when encoded in UTF-8.</p> </note>",
			"routing": {
				"send": {
					"property": "SecretToAuthenticateTarget",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Chap Credentials"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Chap Credentials"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update File System Association"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.UpdateFileSystemAssociation",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Update File System Association",
					"value": "StorageGateway_20130630.UpdateFileSystemAssociation"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update File System Association"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "File System Association ARN",
			"name": "FileSystemAssociationARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the file system association that you want to update.",
			"routing": {
				"send": {
					"property": "FileSystemAssociationARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update File System Association"
					]
				}
			}
		},
		{
			"displayName": "User Name",
			"name": "UserName",
			"type": "string",
			"default": "",
			"description": "The user name of the user credential that has permission to access the root share D$ of the Amazon FSx file system. The user account must belong to the Amazon FSx delegated admin user group.",
			"routing": {
				"send": {
					"property": "UserName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update File System Association"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "Password",
			"type": "string",
			"default": "",
			"description": "The password of the user credential.",
			"routing": {
				"send": {
					"property": "Password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update File System Association"
					]
				}
			}
		},
		{
			"displayName": "Audit Destination ARN",
			"name": "AuditDestinationARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the storage used for the audit logs.",
			"routing": {
				"send": {
					"property": "AuditDestinationARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update File System Association"
					]
				}
			}
		},
		{
			"displayName": "Cache Attributes",
			"name": "CacheAttributes",
			"type": "json",
			"default": "{}",
			"description": "The refresh cache information for the file share or FSx file systems.",
			"routing": {
				"send": {
					"property": "CacheAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update File System Association"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update File System Association"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Information"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.UpdateGatewayInformation",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Update Gateway Information",
					"value": "StorageGateway_20130630.UpdateGatewayInformation"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Information"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Information"
					]
				}
			}
		},
		{
			"displayName": "Gateway Name",
			"name": "GatewayName",
			"type": "string",
			"default": "",
			"description": "The name you configured for your gateway.",
			"routing": {
				"send": {
					"property": "GatewayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Information"
					]
				}
			}
		},
		{
			"displayName": "Gateway Timezone",
			"name": "GatewayTimezone",
			"type": "string",
			"default": "",
			"description": "A value that indicates the time zone of the gateway.",
			"routing": {
				"send": {
					"property": "GatewayTimezone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Information"
					]
				}
			}
		},
		{
			"displayName": "Cloud Watch Log Group ARN",
			"name": "CloudWatchLogGroupARN",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the Amazon CloudWatch log group that you want to use to monitor and log events in the gateway.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html\">What is Amazon CloudWatch Logs?</a> </p>",
			"routing": {
				"send": {
					"property": "CloudWatchLogGroupARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Information"
					]
				}
			}
		},
		{
			"displayName": "Gateway Capacity",
			"name": "GatewayCapacity",
			"type": "options",
			"default": "Small",
			"description": "Specifies the size of the gateway's metadata cache.",
			"options": [
				{
					"name": "Small",
					"value": "Small"
				},
				{
					"name": "Medium",
					"value": "Medium"
				},
				{
					"name": "Large",
					"value": "Large"
				}
			],
			"routing": {
				"send": {
					"property": "GatewayCapacity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Information"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Information"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.UpdateGatewaySoftwareNow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Software Now"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.UpdateGatewaySoftwareNow",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Update Gateway Software Now",
					"value": "StorageGateway_20130630.UpdateGatewaySoftwareNow"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Software Now"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Software Now"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Software Now"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Maintenance Start Time"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.UpdateMaintenanceStartTime",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Update Maintenance Start Time",
					"value": "StorageGateway_20130630.UpdateMaintenanceStartTime"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Maintenance Start Time"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Maintenance Start Time"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Hour Of Day",
			"name": "HourOfDay",
			"type": "number",
			"default": 0,
			"description": "The hour component of the maintenance start time represented as <i>hh</i>, where <i>hh</i> is the hour (00 to 23). The hour of the day is in the time zone of the gateway.",
			"routing": {
				"send": {
					"property": "HourOfDay",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Maintenance Start Time"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Minute Of Hour",
			"name": "MinuteOfHour",
			"type": "number",
			"default": 0,
			"description": "The minute component of the maintenance start time represented as <i>mm</i>, where <i>mm</i> is the minute (00 to 59). The minute of the hour is in the time zone of the gateway.",
			"routing": {
				"send": {
					"property": "MinuteOfHour",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Maintenance Start Time"
					]
				}
			}
		},
		{
			"displayName": "Day Of Week",
			"name": "DayOfWeek",
			"type": "number",
			"default": 0,
			"description": "The day of the week component of the maintenance start time week represented as an ordinal number from 0 to 6, where 0 represents Sunday and 6 Saturday.",
			"routing": {
				"send": {
					"property": "DayOfWeek",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Maintenance Start Time"
					]
				}
			}
		},
		{
			"displayName": "Day Of Month",
			"name": "DayOfMonth",
			"type": "number",
			"default": 0,
			"description": "The day of the month component of the maintenance start time represented as an ordinal number from 1 to 28, where 1 represents the first day of the month and 28 represents the last day of the month.",
			"routing": {
				"send": {
					"property": "DayOfMonth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Maintenance Start Time"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Maintenance Start Time"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.UpdateNFSFileShare",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Update NFS File Share",
					"value": "StorageGateway_20130630.UpdateNFSFileShare"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "File Share ARN",
			"name": "FileShareARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the file share to be updated.",
			"routing": {
				"send": {
					"property": "FileShareARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "KMS Encrypted",
			"name": "KMSEncrypted",
			"type": "boolean",
			"default": true,
			"description": "<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "KMSEncrypted",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "KMS Key",
			"name": "KMSKey",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.",
			"routing": {
				"send": {
					"property": "KMSKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "NFS File Share Defaults",
			"name": "NFSFileShareDefaults",
			"type": "json",
			"default": "{\n  \"DirectoryMode\": {},\n  \"GroupId\": {},\n  \"OwnerId\": {}\n}",
			"description": "The default values for the file share. Optional.",
			"routing": {
				"send": {
					"property": "NFSFileShareDefaults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Default Storage Class",
			"name": "DefaultStorageClass",
			"type": "string",
			"default": "",
			"description": "<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>",
			"routing": {
				"send": {
					"property": "DefaultStorageClass",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Object ACL",
			"name": "ObjectACL",
			"type": "options",
			"default": "private",
			"description": "A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.",
			"options": [
				{
					"name": "Private",
					"value": "private"
				},
				{
					"name": "Public Read",
					"value": "public-read"
				},
				{
					"name": "Public Read Write",
					"value": "public-read-write"
				},
				{
					"name": "Authenticated Read",
					"value": "authenticated-read"
				},
				{
					"name": "Bucket Owner Read",
					"value": "bucket-owner-read"
				},
				{
					"name": "Bucket Owner Full Control",
					"value": "bucket-owner-full-control"
				},
				{
					"name": "AWS Exec Read",
					"value": "aws-exec-read"
				}
			],
			"routing": {
				"send": {
					"property": "ObjectACL",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Client List",
			"name": "ClientList",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of clients that are allowed to access the S3 File Gateway. The list must contain either valid IP addresses or valid CIDR blocks.",
			"routing": {
				"send": {
					"property": "ClientList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Squash",
			"name": "Squash",
			"type": "string",
			"default": "",
			"description": "<p>The user mapped to anonymous user.</p> <p>Valid values are the following:</p> <ul> <li> <p> <code>RootSquash</code>: Only root is mapped to anonymous user.</p> </li> <li> <p> <code>NoSquash</code>: No one is mapped to anonymous user.</p> </li> <li> <p> <code>AllSquash</code>: Everyone is mapped to anonymous user.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "Squash",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Read Only",
			"name": "ReadOnly",
			"type": "boolean",
			"default": true,
			"description": "<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "ReadOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Guess MIME Type Enabled",
			"name": "GuessMIMETypeEnabled",
			"type": "boolean",
			"default": true,
			"description": "<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "GuessMIMETypeEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Requester Pays",
			"name": "RequesterPays",
			"type": "boolean",
			"default": true,
			"description": "<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "RequesterPays",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "File Share Name",
			"name": "FileShareName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>",
			"routing": {
				"send": {
					"property": "FileShareName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Cache Attributes",
			"name": "CacheAttributes",
			"type": "json",
			"default": "{}",
			"description": "Specifies refresh cache information for the file share.",
			"routing": {
				"send": {
					"property": "CacheAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Notification Policy",
			"name": "NotificationPolicy",
			"type": "string",
			"default": "",
			"description": "<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it's best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\\"Upload\\\": {\\\"SettlingTimeInSeconds\\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>",
			"routing": {
				"send": {
					"property": "NotificationPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Audit Destination ARN",
			"name": "AuditDestinationARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the storage used for audit logs.",
			"routing": {
				"send": {
					"property": "AuditDestinationARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update NFS File Share"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.UpdateSMBFileShare",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Update SMB File Share",
					"value": "StorageGateway_20130630.UpdateSMBFileShare"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "File Share ARN",
			"name": "FileShareARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the SMB file share that you want to update.",
			"routing": {
				"send": {
					"property": "FileShareARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "KMS Encrypted",
			"name": "KMSEncrypted",
			"type": "boolean",
			"default": true,
			"description": "<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "KMSEncrypted",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "KMS Key",
			"name": "KMSKey",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.",
			"routing": {
				"send": {
					"property": "KMSKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Default Storage Class",
			"name": "DefaultStorageClass",
			"type": "string",
			"default": "",
			"description": "<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>",
			"routing": {
				"send": {
					"property": "DefaultStorageClass",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Object ACL",
			"name": "ObjectACL",
			"type": "options",
			"default": "private",
			"description": "A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.",
			"options": [
				{
					"name": "Private",
					"value": "private"
				},
				{
					"name": "Public Read",
					"value": "public-read"
				},
				{
					"name": "Public Read Write",
					"value": "public-read-write"
				},
				{
					"name": "Authenticated Read",
					"value": "authenticated-read"
				},
				{
					"name": "Bucket Owner Read",
					"value": "bucket-owner-read"
				},
				{
					"name": "Bucket Owner Full Control",
					"value": "bucket-owner-full-control"
				},
				{
					"name": "AWS Exec Read",
					"value": "aws-exec-read"
				}
			],
			"routing": {
				"send": {
					"property": "ObjectACL",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Read Only",
			"name": "ReadOnly",
			"type": "boolean",
			"default": true,
			"description": "<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "ReadOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Guess MIME Type Enabled",
			"name": "GuessMIMETypeEnabled",
			"type": "boolean",
			"default": true,
			"description": "<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "GuessMIMETypeEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Requester Pays",
			"name": "RequesterPays",
			"type": "boolean",
			"default": true,
			"description": "<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "RequesterPays",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "SMBACL Enabled",
			"name": "SMBACLEnabled",
			"type": "boolean",
			"default": true,
			"description": "<p>Set this value to <code>true</code> to enable access control list (ACL) on the SMB file share. Set it to <code>false</code> to map file and directory permissions to the POSIX permissions.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/storagegateway/latest/userguide/smb-acl.html\">Using Microsoft Windows ACLs to control access to an SMB file share</a> in the <i>Storage Gateway User Guide</i>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "SMBACLEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Access Based Enumeration",
			"name": "AccessBasedEnumeration",
			"type": "boolean",
			"default": true,
			"description": "The files and folders on this share will only be visible to users with read access.",
			"routing": {
				"send": {
					"property": "AccessBasedEnumeration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Admin User List",
			"name": "AdminUserList",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of users or groups in the Active Directory that have administrator rights to the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.",
			"routing": {
				"send": {
					"property": "AdminUserList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Valid User List",
			"name": "ValidUserList",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of users or groups in the Active Directory that are allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.",
			"routing": {
				"send": {
					"property": "ValidUserList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Invalid User List",
			"name": "InvalidUserList",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of users or groups in the Active Directory that are not allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.",
			"routing": {
				"send": {
					"property": "InvalidUserList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Audit Destination ARN",
			"name": "AuditDestinationARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the storage used for audit logs.",
			"routing": {
				"send": {
					"property": "AuditDestinationARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Case Sensitivity",
			"name": "CaseSensitivity",
			"type": "options",
			"default": "ClientSpecified",
			"description": "The case of an object name in an Amazon S3 bucket. For <code>ClientSpecified</code>, the client determines the case sensitivity. For <code>CaseSensitive</code>, the gateway determines the case sensitivity. The default value is <code>ClientSpecified</code>.",
			"options": [
				{
					"name": "Client Specified",
					"value": "ClientSpecified"
				},
				{
					"name": "Case Sensitive",
					"value": "CaseSensitive"
				}
			],
			"routing": {
				"send": {
					"property": "CaseSensitivity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "File Share Name",
			"name": "FileShareName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>",
			"routing": {
				"send": {
					"property": "FileShareName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Cache Attributes",
			"name": "CacheAttributes",
			"type": "json",
			"default": "{}",
			"description": "Specifies refresh cache information for the file share.",
			"routing": {
				"send": {
					"property": "CacheAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Notification Policy",
			"name": "NotificationPolicy",
			"type": "string",
			"default": "",
			"description": "<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it's best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\\"Upload\\\": {\\\"SettlingTimeInSeconds\\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>",
			"routing": {
				"send": {
					"property": "NotificationPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Oplocks Enabled",
			"name": "OplocksEnabled",
			"type": "boolean",
			"default": true,
			"description": "<p>Specifies whether opportunistic locking is enabled for the SMB file share.</p> <note> <p>Enabling opportunistic locking on case-sensitive shares is not recommended for workloads that involve access to files with the same name in different case.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "OplocksEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share Visibility"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.UpdateSMBFileShareVisibility",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Update SMB File Share Visibility",
					"value": "StorageGateway_20130630.UpdateSMBFileShareVisibility"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share Visibility"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share Visibility"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "File Shares Visible",
			"name": "FileSharesVisible",
			"type": "boolean",
			"default": true,
			"description": "The shares on this gateway appear when listing shares.",
			"routing": {
				"send": {
					"property": "FileSharesVisible",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share Visibility"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB File Share Visibility"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB Local Groups"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.UpdateSMBLocalGroups",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Update SMB Local Groups",
					"value": "StorageGateway_20130630.UpdateSMBLocalGroups"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB Local Groups"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB Local Groups"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "SMB Local Groups",
			"name": "SMBLocalGroups",
			"type": "json",
			"default": "{\n  \"GatewayAdmins\": [\n    null\n  ]\n}",
			"description": "A list of Active Directory users and groups that you want to grant special permissions for SMB file shares on the gateway.",
			"routing": {
				"send": {
					"property": "SMBLocalGroups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB Local Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB Local Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB Security Strategy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.UpdateSMBSecurityStrategy",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Update SMB Security Strategy",
					"value": "StorageGateway_20130630.UpdateSMBSecurityStrategy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB Security Strategy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Gateway ARN",
			"name": "GatewayARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "GatewayARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB Security Strategy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "SMB Security Strategy",
			"name": "SMBSecurityStrategy",
			"type": "options",
			"default": "ClientSpecified",
			"description": "<p>Specifies the type of security strategy.</p> <p>ClientSpecified: if you use this option, requests are established based on what is negotiated by the client. This option is recommended when you want to maximize compatibility across different clients in your environment. Supported only in S3 File Gateway.</p> <p>MandatorySigning: if you use this option, file gateway only allows connections from SMBv2 or SMBv3 clients that have signing enabled. This option works with SMB clients on Microsoft Windows Vista, Windows Server 2008 or newer.</p> <p>MandatoryEncryption: if you use this option, file gateway only allows connections from SMBv3 clients that have encryption enabled. This option is highly recommended for environments that handle sensitive data. This option works with SMB clients on Microsoft Windows 8, Windows Server 2012 or newer.</p>",
			"options": [
				{
					"name": "Client Specified",
					"value": "ClientSpecified"
				},
				{
					"name": "Mandatory Signing",
					"value": "MandatorySigning"
				},
				{
					"name": "Mandatory Encryption",
					"value": "MandatoryEncryption"
				}
			],
			"routing": {
				"send": {
					"property": "SMBSecurityStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB Security Strategy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update SMB Security Strategy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Snapshot Schedule"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.UpdateSnapshotSchedule",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Update Snapshot Schedule",
					"value": "StorageGateway_20130630.UpdateSnapshotSchedule"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Snapshot Schedule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Volume ARN",
			"name": "VolumeARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.",
			"routing": {
				"send": {
					"property": "VolumeARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Snapshot Schedule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start At",
			"name": "StartAt",
			"type": "number",
			"default": 0,
			"description": "The hour of the day at which the snapshot schedule begins represented as <i>hh</i>, where <i>hh</i> is the hour (0 to 23). The hour of the day is in the time zone of the gateway.",
			"routing": {
				"send": {
					"property": "StartAt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Snapshot Schedule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Recurrence In Hours",
			"name": "RecurrenceInHours",
			"type": "number",
			"default": 0,
			"description": "Frequency of snapshots. Specify the number of hours between snapshots.",
			"routing": {
				"send": {
					"property": "RecurrenceInHours",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Snapshot Schedule"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "Optional description of the snapshot that overwrites the existing description.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Snapshot Schedule"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>A list of up to 50 tags that can be assigned to a snapshot. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Snapshot Schedule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Snapshot Schedule"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update VTL Device Type"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "StorageGateway_20130630.UpdateVTLDeviceType",
			"type": "options",
			"options": [
				{
					"name": "Storage Gateway 20130630 Update VTL Device Type",
					"value": "StorageGateway_20130630.UpdateVTLDeviceType"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update VTL Device Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "VTL Device ARN",
			"name": "VTLDeviceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the medium changer you want to select.",
			"routing": {
				"send": {
					"property": "VTLDeviceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update VTL Device Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device Type",
			"name": "DeviceType",
			"type": "string",
			"default": "",
			"description": "<p>The type of medium changer you want to select.</p> <p>Valid Values: <code>STK-L700</code> | <code>AWS-Gateway-VTL</code> | <code>IBM-03584L32-0402</code> </p>",
			"routing": {
				"send": {
					"property": "DeviceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update VTL Device Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update VTL Device Type"
					]
				}
			}
		},
];
